'use client';

import { Activity, ArrowRight, Check, FileText, Plane, Radio, Route } from 'lucide-react';

import { Badge, Bar, Prompt, Row, Text, Window } from '@/components/stageshow/kit';
import { Shot } from '@/components/self-hosted-shots';
import './repository-project-shots.css';

export function CargoShot() {
  return (
    <Shot className="repo-shot repo-shot--cargo" height={220}>
      <div className="repo-route">
        <div className="repo-shot__heading"><Route size={16} /><Text>Cargo cycle planner</Text></div>
        <div className="repo-route__stops">
          <Text>CGK</Text><Text>SIN</Text><Text>CGK</Text>
        </div>
        <div className="repo-route__track"><span /><Plane size={18} /><span /></div>
        <div className="repo-route__times">
          <Text>00:30 UTC</Text><Text>03:40 UTC</Text><Text>06:25 UTC</Text>
        </div>
        <div className="repo-route__footer"><Text>Boeing 777F</Text><Text>2 legs</Text></div>
      </div>
    </Shot>
  );
}

export function AcarsShot() {
  return (
    <Shot className="repo-shot repo-shot--acars" height={220}>
      <Window className="repo-shot__window" title="Sigantara ACARS" toolbar={<Activity size={14} />}>
        <div className="repo-telemetry">
          <div className="repo-telemetry__status">
            <div className="repo-shot__heading"><Radio size={16} /><Text>X-Plane connected</Text></div>
            <Badge tone="success">Recording</Badge>
          </div>
          <div className="repo-telemetry__primary">
            <div>
              <Text className="repo-shot__muted">Altitude</Text>
              <div className="repo-telemetry__value">35,000 <span>ft</span></div>
            </div>
            <svg className="repo-telemetry__trace" viewBox="0 0 110 46">
              <path d="M2 42h14l10-6 9 2 14-14 14 2L82 9h26" />
            </svg>
          </div>
          <div className="repo-telemetry__secondary"><Text>Ground speed</Text><Text>451 kt</Text></div>
        </div>
      </Window>
    </Shot>
  );
}

export function EfbShot() {
  return (
    <Shot className="repo-shot repo-shot--efb" height={220}>
      <div className="repo-dispatch">
        <div className="repo-shot__heading"><FileText size={16} /><Text>Dispatch release</Text></div>
        <div className="repo-dispatch__route"><Text>WIII</Text><ArrowRight size={20} /><Text>WADD</Text></div>
        <div className="repo-dispatch__tabs"><Text>Flight plan</Text><Text>Weather</Text><Text>Charts</Text></div>
        <Row className="repo-dispatch__row" pad={0} title={<Text>SimBrief dispatch</Text>} meta={<Badge tone="success">Imported</Badge>} />
      </div>
    </Shot>
  );
}

export function A380Shot() {
  return (
    <Shot className="repo-shot repo-shot--a380" height={220}>
      <Window chrome="terminal" className="repo-shot__window" title="A380X · macOS build">
        <div className="repo-build">
          <Prompt path="~/a380x">bash mac.sh</Prompt>
          <div><Check size={15} /><Text>X-Plane 12 located</Text></div>
          <div><Check size={15} /><Text>Aircraft files built</Text></div>
          <div><Check size={15} /><Text>Plugin ready for testing</Text></div>
        </div>
      </Window>
    </Shot>
  );
}

export function KolShot() {
  return (
    <Shot className="repo-shot repo-shot--kol" height={220}>
      <div className="repo-report">
        <Text className="repo-shot__heading">Campaign report</Text>
        <div className="repo-report__chart">
          <Text className="repo-shot__muted">Post views</Text>
          <div className="repo-report__bars">
            {[16, 25, 20, 34, 29, 43, 38, 54, 46, 60, 55, 66].map((height) => (
              <span key={height} style={{ height }} />
            ))}
          </div>
        </div>
        <div className="repo-report__channels">
          <Row className="repo-report__row" pad={0} title={<Text>TikTok</Text>} meta={<Bar w={38} tone={3} />} />
          <Row className="repo-report__row" pad={0} title={<Text>Instagram</Text>} meta={<Bar w={30} tone={3} />} />
        </div>
      </div>
    </Shot>
  );
}
