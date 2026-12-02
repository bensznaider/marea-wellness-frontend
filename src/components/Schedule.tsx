import type { ScheduleConfig } from "../config/types";

export default function Schedule({ title, message, items }: ScheduleConfig) {
  return (
    <div className="schedule">
      <h3>{title}</h3>
      <p>{message}</p>
      <ul>
        {items.map((s) => (
          <li key={`${s.day}-${s.time}-${s.activity}`}>
            <span className="schedule__day">{s.day}</span>
            <span className="schedule__time">{s.time}</span>
            <span className="schedule__activity">{s.activity}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
