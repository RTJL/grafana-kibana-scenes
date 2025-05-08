import { SceneAppPage } from '@grafana/scenes';
import { kibanaScene } from './kibanaScene';
import { prefixRoute } from '../../utils/utils.routing';
import { ROUTES } from '../../constants';

export const kibanaPage = new SceneAppPage({
  title: 'Kibana',
  url: prefixRoute(ROUTES.Kibana),
  getScene: kibanaScene,
});
