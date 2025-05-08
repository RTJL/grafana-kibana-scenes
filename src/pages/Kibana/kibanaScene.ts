import { EmbeddedScene, SceneFlexLayout, SceneFlexItem, PanelBuilders, SceneVariableSet, TestVariable, SceneControlsSpacer, SceneTimePicker, SceneRefreshPicker, VariableValueSelectors } from '@grafana/scenes';
import { Counter } from 'components/Counter/Counter';

export function kibanaScene() {
  const abc = new TestVariable({
    name: 'app_name',
    query: 'A.*',
    value: 'server',
    text: '',
    delayMs: 1000,
    options: [],
    description: 'Server name',
  });

  return new EmbeddedScene({
    controls: [
      new VariableValueSelectors({ layout: 'vertical' }),
      new SceneControlsSpacer(),
      new SceneTimePicker({}),
      new SceneRefreshPicker({}),
    ],
    $variables: new SceneVariableSet({
      variables: [
        abc,
        // new AdHocFiltersVariable({
        //   name: 'filters',
        //   hide: VariableHide.hideLabel,
        //   layout: 'vertical',
        //   applyMode: 'manual',
        //   supportsMultiValueOperators: true,
        //   filters: [
        //     { key: 'additional_data', operator: 'contains', value: 'grafana', condition: '' }
        //   ],
        //   getTagKeysProvider: async (variable: AdHocFiltersVariable, currentKey: string | null) => {
        //     await new Promise((resolve) => setTimeout(resolve, 200));
        //     return {
        //       replace: true,
        //       values: [
        //         { text: 'additional_data' },
        //         { text: 'message' },
        //         { text: 'common_trace_id' }
        //       ],
        //     };
        //   },
        //   getTagValuesProvider: async (variable: AdHocFiltersVariable, filter: AdHocVariableFilter) => {
        //     await new Promise((resolve) => setTimeout(resolve, 400));
        //     return {
        //       replace: true,
        //       values: ['A', 'B', 'C', 'D', 'E', 'F', 'grafana'].map((v) => ({ text: v })),
        //     };
        //   },
        // }),
      ]
    }),
    body: new SceneFlexLayout({
      direction: 'column',
      children: [
        getLeftAndRightPanel()
      ],
    }),
  });
}

function getLeftAndRightPanel() {
  return new SceneFlexLayout({
    children: [
      new SceneFlexItem({
        minWidth: '200px',
        maxWidth: '300px',
        // width: '30%',
        // height: 300,
        body: PanelBuilders.text()
          .setTitle('Facets panel')
          .setOption('content', 'Facets! $app_name')
          .build(),
      }),
      new SceneFlexItem({
        // width: '70%',
        // height: 300,
        body: new Counter(),
        // body: PanelBuilders.text().setTitle('Kibana panel').setOption('content', 'Kibana!').build(),
      }),
    ],
  });
}

