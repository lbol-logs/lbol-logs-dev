import { TCards, TDialogueConfigs, TStation } from 'utils/types/runData';
import DialogueWidget from '../parts/dialogueWidget';
import { convertCards, getChosen, getNext } from 'utils/functions/helpers';
import { configsData } from 'configs/globals';
import EventTemplate from './eventTemplate';

function KogasaSpook({ station }: { station: TStation }) {
  const { eventsConfigs, dialoguesConfigs } = configsData;

  const { Data, Id } = station;

  if (!Data) return null;

  const { Choices } = Data;

  const id = Id as string;
  const configs = dialoguesConfigs.get(id);

  const { current, next: options } = configs;
  const { misfortune } = eventsConfigs.get(id);

  const [next] = getNext(options);
  const chosen = getChosen(Choices, 0);

  const cards: Array<TCards> = [];

  cards[0] = convertCards([misfortune]);

  const dialogueConfigs: TDialogueConfigs = {
    current,
    next,
    chosen,
    cards
  };

  return (
    <EventTemplate station={station} id={id}>
      <DialogueWidget id={id} dialogueConfigs={dialogueConfigs} />
    </EventTemplate>
  );
}

export default KogasaSpook;