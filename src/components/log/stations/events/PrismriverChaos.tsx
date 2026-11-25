import { TStation } from 'utils/types/runData';
import { configsData } from 'configs/globals';
import usePrismriverChaos from 'hooks/usePrismriverChaos';
import EventTemplate from './eventTemplate';

function PrismriverChaos({ station }: { station: TStation }) {
  const { dialoguesConfigs } = configsData;

  const { Data, Id } = station;

  const id = Id as string;
  const configs = dialoguesConfigs.get(id);

  const dialogues = usePrismriverChaos({ id, Data, configs });

  if (!Data) return null;

  return (
    <EventTemplate station={station} id={id}>
      {dialogues}
    </EventTemplate>
  );
}

export default PrismriverChaos;