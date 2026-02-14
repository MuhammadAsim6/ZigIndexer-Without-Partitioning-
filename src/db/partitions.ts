import { PoolClient } from 'pg';
import { getLogger } from '../utils/logger.js';

const log = getLogger('db/partitions');

/**
 * Ensures partitions exist for the given height range.
 * DEPRECATED: Partitions have been removed from the schema.
 * This function is now a no-op to avoid breaking existing callers.
 */
export async function ensureCorePartitions(client: PoolClient, minHeight: number, maxHeight: number): Promise<void> {
  // No-op: Table partitioning has been disabled.
  return;
}

/**
 * Ensures IBC partitions exist.
 * DEPRECATED: Partitions have been removed from the schema.
 */
export async function ensureIbcPartitions(client: PoolClient, minSeq: number, maxSeq: number): Promise<void> {
  // No-op: Table partitioning has been disabled.
  return;
}
