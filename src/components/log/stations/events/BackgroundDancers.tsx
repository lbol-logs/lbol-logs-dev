import { TStation } from 'utils/types/runData';
import { configsData } from 'configs/globals';
import useBackgroundDancers from 'hooks/useBackgroundDancers';
import EventTemplate from './eventTemplate';

function BackgroundDancers({ station }: { station: TStation }) {
  const { eventsConfigs, dialoguesConfigs } = configsData;

  const { Data, Id } = station;

  const id = Id as string;
  const configs = dialoguesConfigs.get(id);
  const eventConfigs = eventsConfigs.get(id);

  const dialogues = useBackgroundDancers({ id, Data, configs, eventConfigs });

  if (!Data) return null;

  return (
    <EventTemplate station={station} id={id}>
      {dialogues}
    </EventTemplate>
  );
}

export default BackgroundDancers;