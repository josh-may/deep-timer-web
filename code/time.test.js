import test from 'node:test';
import assert from 'node:assert/strict';
import { formatTime, remainingAt } from './time.js';
test('formats countdowns without displaying zero early', () => { assert.equal(formatTime(1), '0:01'); assert.equal(formatTime(90000), '1:30'); assert.equal(formatTime(3600000), '1:00:00'); assert.equal(formatTime(-100), '0:00'); });
test('countdown catches up after background throttling and stops at zero', () => { assert.equal(remainingAt(10000, 7000), 3000); assert.equal(remainingAt(10000, 25000), 0); });
