import { TCards, TDialogueConfigs, TStation } from 'utils/types/runData';
import DialogueWidget from '../parts/dialogueWidget';
import { convertCards, getChosen, getNext } from 'utils/functions/helpers';
import { configsData } from 'configs/globals';
import { useContext } from 'react';
import { LogContext } from 'contexts/logContext';
import EventTemplate from './eventTemplate';

function HinaCollect({ station }: { station: TStation }) {
  const { holdings } = useContext(LogContext);
  const { dialoguesConfigs, cardsConfigs } = configsData;

  const { Data, Id, Node: { Act, Level } } = station;

  if (!Data) return null;

  const { Choices, Card } = Data;

  const id = Id as string;
  const configs = dialoguesConfigs.get(id);

  const { current, next: options } = configs;

  const [next] = getNext(options);
  const chosen = getChosen(Choices, 0);

  const cards: Array<TCards> = [];

  {
    const currentHoldingIndex = holdings.findIndex(({ Act: a, Level: l }) => Act === a && Level === l);
    const lastHolding = holdings[currentHoldingIndex - 1];
    const { Cards } = lastHolding;
    const _cards = Cards.filter(card => {
      const { isMisfortune, isUnremovable } = cardsConfigs.get(card);
      return isMisfortune && !isUnremovable;
    });
    cards[0] = _cards;
  }
  if (Card) cards[1] = convertCards([Card]);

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

export default HinaCollect;