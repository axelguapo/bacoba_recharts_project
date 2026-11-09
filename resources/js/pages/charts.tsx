import { Head } from '@inertiajs/react';
import { useState } from 'react';
import MonthlyLineChart from '@/components/charts/MonthlyLineChart';
import ProgramBarChart from '@/components/charts/ProgramBarChart';
import ProgramPieChart from '@/components/charts/ProgramPieChart';
import PendingInvitationsModal from '@/components/pending-invitations-modal';
import type { DashboardInvitation } from '@/types';

type Props = {
  pendingInvitations?: DashboardInvitation[];
};

export default function Charts({ pendingInvitations = [] }: Props) {
  const [showInvitations, setShowInvitations] = useState(
    pendingInvitations.length > 0,
  );

  return (
    <>
      <Head title="Student Analytics" />
      <PendingInvitationsModal
        invitations={pendingInvitations}
        open={pendingInvitations.length > 0 && showInvitations}
        onOpenChange={setShowInvitations}
      />
      <main className="min-h-screen bg-slate-50 p-6">
        <h1 className="text-3xl font-bold text-slate-800">
          Student Analytics
        </h1>

        <p className="mt-2 text-slate-500">
          Overview of student registrations and programs.
        </p>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <section className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-4 font-semibold">
              Monthly Registrations
            </h2>
            <MonthlyLineChart />
          </section>

          <section className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-4 font-semibold">
              Students by Program
            </h2>
            <ProgramBarChart />
          </section>

          <section className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-4 font-semibold">
              Program Distribution
            </h2>
            <ProgramPieChart />
          </section>
        </div>
      </main>
    </>
  );
}