import { entities } from "../interface/entities";
import { entitiesRepository } from "../repository/entity.respository";

export const getEntitiesService = async (): Promise<entities[]> => {
  try {
    const entityDefinitions = await entitiesRepository();
    return entityDefinitions;
  } catch (error) {
    throw error;
  }
};
