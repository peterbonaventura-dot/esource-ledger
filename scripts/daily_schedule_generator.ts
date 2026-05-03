import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    const residents = await base44.asServiceRole.entities.ResidentProfile.filter({ status: 'active' });

    if (!residents || residents.length === 0) {
      return Response.json({ message: 'No active residents found' }, { status: 200 });
    }

    const results: Array<Record<string, unknown>> = [];
    const errors: Array<Record<string, unknown>> = [];

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const rangeStart = tomorrow.toISOString().split('T')[0];
    const rangeEnd = rangeStart;

    for (const resident of residents) {
      try {
        const response = await base44.asServiceRole.functions.invoke('generateAISchedule', {
          resident_id: resident.id,
          range_start: rangeStart,
          range_end: rangeEnd,
        });

        const proposal = response.data;

        if (proposal?.validation?.safe_to_auto_publish) {
          for (const activity of proposal.schedule_version.activities ?? []) {
            await base44.asServiceRole.entities.ScheduledActivity.create({
              activity_id: activity.activity_id,
              activity_name: activity.title,
              program_id: resident.program_id,
              start_date: activity.start?.split('T')[0],
              start_time: activity.start?.split('T')[1]?.substring(0, 5),
              duration_minutes: Math.round((new Date(activity.end).getTime() - new Date(activity.start).getTime()) / 60000),
              location: activity.location_id,
              assigned_resident_ids: [resident.id],
              facilitator_id: activity.staff_assignment?.staff_id,
              status: 'scheduled',
              notes: `Auto-generated daily schedule - ${activity.resident_instructions ?? ''}`,
              activity_notes: [
                {
                  note: `Auto-published by ScheduleGen AI. Staff: ${activity.staff_instructions ?? ''}`,
                  added_by_name: 'ScheduleGen AI',
                  added_by_role: 'system',
                  timestamp: new Date().toISOString(),
                },
              ],
            });
          }

          results.push({
            resident_id: resident.id,
            resident_name: `${resident.first_name} ${resident.last_name}`,
            activities_count: proposal.schedule_version.activities?.length ?? 0,
            status: 'published',
          });
        } else {
          results.push({
            resident_id: resident.id,
            resident_name: `${resident.first_name} ${resident.last_name}`,
            status: 'needs_approval',
            reason: proposal?.validation?.has_critical_conflicts
              ? 'Critical conflicts detected'
              : 'Manual approval required',
          });
        }
      } catch (error) {
        errors.push({
          resident_id: resident.id,
          resident_name: `${resident.first_name} ${resident.last_name}`,
          error: error instanceof Error ? error.message : String(error),
        });
      }
    }

    return Response.json({
      message: 'Daily schedule generation completed',
      date: rangeStart,
      total_residents: residents.length,
      successful: results.filter((r) => r.status === 'published').length,
      needs_approval: results.filter((r) => r.status === 'needs_approval').length,
      errors: errors.length,
      results,
      errors,
    });
  } catch (error) {
    console.error('Daily schedule generation error:', error);
    return Response.json(
      { error: error instanceof Error ? error.message : String(error) },
      { status: 500 },
    );
  }
});
