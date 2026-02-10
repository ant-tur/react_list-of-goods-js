import { useState } from 'react';
import classNames from 'classnames';

import { List } from './components/List/List';

import 'bulma/css/bulma.css';
import './App.scss';

export const goodsFromServer = [
  'Dumplings',
  'Carrot',
  'Eggs',
  'Ice cream',
  'Apple',
  'Bread',
  'Fish',
  'Honey',
  'Jam',
  'Garlic',
];

export const App = () => {
  const [filter, setFilter] = useState('');
  const [isReverse, setIsReverse] = useState(false);

  function handleGoodsList() {
    const visibleGoods = [...goodsFromServer];

    if (filter === 'alph') {
      visibleGoods.sort((good1, good2) => good1.localeCompare(good2));
    }

    if (filter === 'length') {
      visibleGoods.sort((good1, good2) => good1.length - good2.length);
    }

    if (isReverse) {
      visibleGoods.reverse();
    }

    return visibleGoods;
  }

  return (
    <div className="section content">
      <div className="buttons">
        <button
          type="button"
          className={classNames('button is-info', {
            'is-light': filter !== 'alph',
          })}
          onClick={() => setFilter('alph')}
        >
          Sort alphabetically
        </button>

        <button
          type="button"
          className={classNames('button is-success', {
            'is-light': filter !== 'length',
          })}
          onClick={() => setFilter('length')}
        >
          Sort by length
        </button>

        <button
          type="button"
          className={classNames('button is-warning', {
            'is-light': !isReverse,
          })}
          onClick={() => setIsReverse(prev => !prev)}
        >
          Reverse
        </button>

        {filter || isReverse ? (
          <button
            type="button"
            className="button is-danger is-light"
            onClick={() => {
              setFilter('');
              setIsReverse(false);
            }}
          >
            Reset
          </button>
        ) : (
          ''
        )}
      </div>

      <List goods={handleGoodsList()} />
    </div>
  );
};
