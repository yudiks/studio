import AppLayout from '@/components/app-layout';
import WeeklySchedule from '@/components/weekly-schedule';

export default function SchedulingPage() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <header className="py-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
            My Weekly Schedule
          </h1>
          <p className="text-center text-muted-foreground mt-2">A new reading passage assigned each day to keep you on track!</p>
        </header>

        <section>
          <WeeklySchedule />
        </section>
      </div>
    </AppLayout>
  );
}
