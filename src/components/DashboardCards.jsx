import { Wallet, TrendingUp, Star } from "lucide-react";
import { Card } from "./ui/Card";

const DashboardCard = ({ title, amount, icon: Icon, backgroundColor, shadowColor, subtitle }) => (
  <Card style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
    <div 
      style={{ 
        padding: '0.75rem', 
        borderRadius: '1rem', 
        backgroundColor: backgroundColor,
        boxShadow: `0 4px 12px ${shadowColor}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <Icon size={24} color="white" />
    </div>
    <div>
      <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500 }}>{title}</p>
      <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-main)' }}>${amount.toLocaleString()}</h3>
      {subtitle && <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '0.25rem' }}>{subtitle}</p>}
    </div>
  </Card>
);

export const DashboardCards = ({ stats }) => {
  return (
    <div className="grid-3">
      <DashboardCard
        title="Total Balance"
        amount={stats.total}
        icon={Wallet}
        backgroundColor="var(--primary)"
        shadowColor="var(--primary-glow)"
      />
      <DashboardCard
        title="This Month"
        amount={stats.currentMonthTotal}
        icon={TrendingUp}
        backgroundColor="var(--secondary)"
        shadowColor="var(--secondary-glow)"
      />
      <DashboardCard
        title="Top Category"
        amount={stats.topCategory?.amount || 0}
        subtitle={stats.topCategory?.name || "N/A"}
        icon={Star}
        backgroundColor="var(--warning)"
        shadowColor="var(--warning-glow)"
      />
    </div>
  );
};
