import { entityDataRepository } from "../repository/entityData.repository";

interface EntityDataParams {
    entityName: string;
    top?: number;
    select?: string[];
    filter?: string;
}

export const getEntityDataService = async (params: EntityDataParams) => {
  try {
    const entityData = await entityDataRepository(params);
    return entityData;
  } catch (error) {
    throw error;
  }
};