import React from 'react';
import {
  MultiValueVariable,
  SceneComponentProps,
  sceneGraph,
  SceneObjectBase,
  SceneObjectState,
} from '@grafana/scenes';

// 1. Create interface that describes state of the scene object
interface CounterState extends SceneObjectState {
  count: number;
  test: string;
}

export class Counter extends SceneObjectBase<CounterState> {
  public static Component = CounterRenderer;

  public constructor() {
    super({
      count: 0,
      test: '',
    });
  }

  public onIncrement = () => {
    this.setState({
      count: this.state.count + 1,
    });
  };
}

function CounterRenderer({ model }: SceneComponentProps<Counter>) {
  const data = sceneGraph.getData(model).useState();

  console.log('abc');
  console.log(data.data);

  const {count, test} = model.useState();

  // console.log(count);
  // console.log(test);

  return (
    <div>
      {/* <div>{data.$variables?.getByName('app-name')}</div> */}
      <div>{JSON.stringify(data.data?.timeRange)}</div>
      <div>{test}</div>
      <div>Counter: {count}</div>
      <button onClick={model.onIncrement}>Increase</button>
    </div>
  );
}