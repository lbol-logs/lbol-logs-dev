import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { TExhibit, TExhibitChange, TExhibitObj } from 'utils/types/runData';
import ExhibitImage from 'components/common/parts/exhibitImage';
import { configsData } from 'configs/globals';
import { getEntityNs } from 'utils/functions/helpers';
import { CommonContext } from 'contexts/commonContext';

function ExhibitCard({ exhibit, isNotAdded }: { exhibit: TExhibit | TExhibitObj | TExhibitChange, isNotAdded?: boolean }) {
  const { exhibitsConfigs } = configsData;
  const { setEntityModal } = useContext(CommonContext);
  const { t } = useTranslation();

  const isExhibit = typeof exhibit === 'string';
  const _exhibit = isExhibit ? { Id: exhibit } : exhibit;
  const [ns] = getEntityNs({ exhibit: _exhibit });

  const { Id } = _exhibit;
  const { Rarity } = exhibitsConfigs.get(Id);
  let key = `${Id}.Name`;
  let counter = null;

  if (!isExhibit) {
    const { Counter } = _exhibit;
    if (Id === 'IdolTshirt') {
      if (Counter === 3) key += '3';
    }
    else if (Counter !== undefined) {
      counter = (
        <span className="c-exhibit__counter">
          {'('}{Counter}{')'}
        </span>
      );
    }
  }

  function onClick() {
    setEntityModal({ exhibit: _exhibit });
  }

  return (
    <span className={`c-entity c-entity--${Rarity} ${isNotAdded === true ? 'c-entity--not-added' : ''} c-exhibit`} onClick={onClick}>
      <ExhibitImage className="c-exhibit__img" exhibit={Id} alt="" />
      <span className="c-entity__text c-exhibit__text">{t(key, { ns })}</span>
      {counter}
    </span>
  );
}

export default ExhibitCard;