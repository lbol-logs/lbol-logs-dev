import { TStation } from 'utils/types/runData';
import RewardsWidget from '../parts/rewardsWidget';
import EventHead from '../parts/eventHead';
import { ReactNode } from 'react';

function EventTemplate({ station, id, children, callback, name, showRewards = true }: { station: TStation, id: string | null, children?: ReactNode, callback?: Function, name?: string, showRewards?: boolean }) {
  return (
    <div className="p-station__body">
      <div className="p-station__main">
        <div className="p-event">
          {id && <EventHead id={id} callback={callback} name={name} />}
          <div className="p-event__body">
            <div className="p-dialogues">
              {children}
            </div>
          </div>
        </div>
      </div>
      {showRewards && <RewardsWidget station={station} />}
    </div>
  );
}

export default EventTemplate;