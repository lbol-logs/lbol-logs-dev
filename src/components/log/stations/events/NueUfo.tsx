import { TDialogueConfigs, TExhibits, TStation } from 'utils/types/runData';
import DialogueWidget from '../parts/dialogueWidget';
import { getChosen, getNext } from 'utils/functions/helpers';
import { configsData } from 'configs/globals';
import { TObjAny } from 'utils/types/common';
import EventTemplate from './eventTemplate';

function NueUfo({ station }: { station: TStation }) {
  const { eventsConfigs, dialoguesConfigs } = configsData;

  const { Data, Id } = station;

  if (!Data) return null;

  const { Choices, Values = {}, LoseMax } = Data;

  const id = Id as string;
  const configs = dialoguesConfigs.get(id);

  const { current, next: options } = configs;
  const { exhibits: [exhibit0, exhibit1] } = eventsConfigs.get(id);

  const [next] = getNext(options);
  const chosen = getChosen(Choices, 0);

  const props: Array<TObjAny> = [];
  const exhibits: Array<TExhibits> = [[exhibit0], [exhibit1]];

  {
    const values = { 0: Values[0] };
    props[0] = { values };
  }
  {
    const values = { 0: LoseMax };
    props[1] = { values };
  }

  const dialogueConfigs: TDialogueConfigs = {
    current,
    next,
    chosen,
    props,
    exhibits
  };

  return (
    <EventTemplate station={station} id={id}>
      <DialogueWidget id={id} dialogueConfigs={dialogueConfigs} />
    </EventTemplate>
  );
}

export default NueUfo;