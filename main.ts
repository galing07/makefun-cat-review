// Four stars, one withheld for doors.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = 'Four stars: opens doors only after I sit behind them, but the laptop is warm and the 3 a.m. ankle service is prompt.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${line}\n`, 'utf8');
