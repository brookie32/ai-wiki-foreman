import { defineTool } from "eve/tools";
import grep from "../../../lib/grep-tool.js";

export default defineTool({
  ...grep,
});
