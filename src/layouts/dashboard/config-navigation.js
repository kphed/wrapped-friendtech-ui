import { useMemo } from 'react';
import { useTranslate } from 'src/locales';
import SvgColor from 'src/components/svg-color';

const icon = (name) => (
  <SvgColor src={`/assets/icons/navbar/${name}.svg`} sx={{ width: 1, height: 1 }} />
);

export function useNavData() {
  const { t } = useTranslate();

  const data = useMemo(
    () => [
      {
        subheader: t('tools'),
        items: [
          {
            title: t('Friends'),
            path: '/friends',
            icon: icon('ic_label'),
          },
        ],
      },
    ],
    [t]
  );

  return data;
}
