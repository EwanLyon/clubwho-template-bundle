import type NodeCG from "nodecg/types";
import * as nodecgApiContext from "./util/nodecg-api-context";

module.exports = async (nodecg: NodeCG.ServerAPI) => {
	nodecgApiContext.set(nodecg);

	await init();

	nodecg.log.info("Initialization successful.");
};

async function init() {
	require("./replicants");
}
