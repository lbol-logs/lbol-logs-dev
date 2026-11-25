import { TDialogueConfigs, TStation } from 'utils/types/runData';
import DialogueWidget from '../parts/dialogueWidget';
import { TObjAny } from 'utils/types/common';
import { getChosen, getNext } from 'utils/functions/helpers';
import { configsData } from 'configs/globals';
import EventTemplate from './eventTemplate';

function MystiaBbq({ station }: { station: TStation }) {
  const { eventsConfigs, dialoguesConfigs } = configsData;

  const { Data, Id } = station;

  if (!Data) return null;

  const { Choices, Values } = Data;

  const id = Id as string;
  const configs = dialoguesConfigs.get(id);

  const { money } = eventsConfigs.get(id);

  let first = null;
  let second = null;

  {
    const { current, next: options } = configs[0];

    const [next] = getNext(options);
    const chosen = getChosen(Choices, 0);

    const props: Array<TObjAny> = [];

    {
      const values = { 0: Values[1] };
      props[0] = { values };
    }
    {
      const values = { 0: Values[0] };
      props[1] = { values };
    }

    const dialogueConfigs: TDialogueConfigs = {
      current,
      next,
      chosen,
      props
    };

    first = <DialogueWidget id={id} dialogueConfigs={dialogueConfigs} />;
  }

  {
    const chosen = getChosen(Choices, 1);
    if (chosen !== undefined) {
      const { current, next: options } = configs[1][getChosen(Choices, 0)];

      const [next] = getNext(options);

      const currentComponents = { 0: money };
      const props: Array<TObjAny> = [];

      const values = { 0: money };
      props[0] = { values };

      const dialogueConfigs: TDialogueConfigs = {
        current,
        currentComponents,
        next,
        chosen,
        props
      };

      second = <DialogueWidget id={id} dialogueConfigs={dialogueConfigs} />;
    }
  }

  return (
    <EventTemplate station={station} id={id}>
      {first}
      {second}
    </EventTemplate>
  );
}

export default MystiaBbq;