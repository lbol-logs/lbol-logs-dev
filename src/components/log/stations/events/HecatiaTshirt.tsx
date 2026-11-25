import { TDialogueConfigs, TExhibitObj, TExhibits, TStation } from 'utils/types/runData';
import DialogueWidget from '../parts/dialogueWidget';
import { getChosen, getNext } from 'utils/functions/helpers';
import { configsData } from 'configs/globals';
import { TComponents } from 'utils/types/common';
import ExhibitCards from 'components/log/entityCards/exhibitCards';
import EventTemplate from './eventTemplate';

function HecatiaTshirt({ station }: { station: TStation }) {
  const { eventsConfigs, dialoguesConfigs } = configsData;

  const { Data, Id } = station;

  if (!Data) return null;

  const { Choices } = Data;

  const id = Id as string;
  const configs = dialoguesConfigs.get(id);

  const { current, next: options } = configs;
  const { exhibit, counter } = eventsConfigs.get(id);

  const [next] = getNext(options);
  const chosen = getChosen(Choices, 0);

  const befores: TComponents = [];
  const exhibits: Array<TExhibits> = [];

  exhibits[0] = [exhibit];
  const Exhibit: TExhibitObj = {
    Id: exhibit,
    Counter: counter
  };
  befores[1] = <ExhibitCards exhibits={[Exhibit]} />;

  const dialogueConfigs: TDialogueConfigs = {
    current,
    next,
    chosen,
    befores,
    exhibits
  };

  return (
    <EventTemplate station={station} id={id}>
      <DialogueWidget id={id} dialogueConfigs={dialogueConfigs} />
    </EventTemplate>
  );
}

export default HecatiaTshirt;