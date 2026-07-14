import { MetricCardFrame } from './Widget.styles';

export default function MetricCard({ label, value, detail, tone = 'green' }) {
  return (
    <MetricCardFrame tone={tone}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </MetricCardFrame>
  );
}
