import * as nodecgApiContext from "./util/nodecg-api-context";

const nodecg = nodecgApiContext.get();

export const exampleRep = nodecg.Replicant<number>("example:rep", { defaultValue: 0 });
