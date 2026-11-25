import { TStation } from 'utils/types/runData';
import RewardsWidget from '../parts/rewardsWidget';
import EventHead from '../parts/eventHead';

function EventTemplate({ station }: { station: TStation }) {
  const { Id } = station;
  const id = Id as string;

  return (
    <div className="p-station__body">
      <div className="p-station__main">
        <div className="p-event">
          <EventHead id={id} />
          <div className="p-event__body">
            <div className="p-dialogues">
              
            </div>
          </div>
        </div>
      </div>
      <RewardsWidget station={station} />
    </div>
  );
}

export default EventTemplate;