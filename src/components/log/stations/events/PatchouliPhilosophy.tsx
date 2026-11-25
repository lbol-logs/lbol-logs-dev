import { TDialogueConfigs, TStation } from 'utils/types/runData';
import DialogueWidget from '../parts/dialogueWidget';
import { TComponents, TObjAny } from 'utils/types/common';
import { getChosen, getNext } from 'utils/functions/helpers';
import { configsData } from 'configs/globals';
import { useTranslation } from 'react-i18next';
import BaseManasWidget from 'components/common/parts/baseManasWidget';
import EventTemplate from './eventTemplate';

function PatchouliPhilosophy({ station }: { station: TStation }) {
  const { dialoguesConfigs } = configsData;
  const { t } = useTranslation();

  const { Data, Id } = station;

  if (!Data) return null;

  const { Choices, BaseMana } = Data;

  const id = Id as string;
  const configs = dialoguesConfigs.get(id);

  const { current, next: options } = configs;

  const [next] = getNext(options, [0, 1]);
  const chosen = getChosen(Choices, 0);

  const props: Array<TObjAny> = [];
  const befores: TComponents = [];

  const values = { 0: t(`${Id}.${options['0_0']}`, { ns: 'dialogues' }) };
  props[0] = { values };
  if (BaseMana) befores[0] = <BaseManasWidget baseMana={BaseMana} />;

  const dialogueConfigs: TDialogueConfigs = {
    current,
    next,
    chosen,
    props,
    befores
  };

  return (
    <EventTemplate station={station} id={id}>
      <DialogueWidget id={id} dialogueConfigs={dialogueConfigs} />
    </EventTemplate>
  );
}

export default PatchouliPhilosophy;