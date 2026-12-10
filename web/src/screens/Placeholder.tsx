import { Topbar } from '../ui/Topbar';
import { L } from '../i18n';
export function Placeholder({ title }: { title: string }) {
  return (
    <div className="screen">
      <Topbar title={title} />
      <div className="content screen-body"><p className="t-muted">{L.common.underConstruction}</p></div>
    </div>
  );
}
