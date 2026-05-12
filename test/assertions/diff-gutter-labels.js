import test from '@ava/test';
import concordance from 'concordance';

import {AssertionError, Assertions} from '../../lib/assert.js';
import concordanceOptions from '../../lib/concordance-options.js';

const pass = () => {};
const fail = error => {
	throw error;
};

test('assertion diffs explain actual and expected gutters', t => {
	const assertions = new Assertions({pass, fail});

	const error = t.throws(() => {
		assertions.deepEqual({value: 'actual'}, {value: 'expected'});
	}, {instanceOf: AssertionError});

	t.is(error.formattedDetails[0].label, 'Difference (- actual, + expected):');
});

test('snapshot diffs explain received and snapshot gutters', t => {
	const snapshot = concordance.describe('snapshot', concordanceOptions);
	const received = concordance.describe('received', concordanceOptions);
	const assertions = new Assertions({
		compareWithSnapshot: () => ({
			actual: snapshot,
			expected: received,
			pass: false,
		}),
		fail,
		pass,
	});

	const error = t.throws(() => {
		assertions.snapshot('received');
	}, {instanceOf: AssertionError});

	t.is(error.formattedDetails[0].label, 'Difference (- received, + snapshot):');
});
