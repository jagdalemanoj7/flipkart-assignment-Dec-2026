import { test } from "@playwright/test";
import { APICommons } from "../../commons/api/api-commons.ts";
import testData from "../../testdata/api/data.json" with { type: "json" };

test.describe("GitHub API", async () => {
    let apiCommons: APICommons;

    // Initialise the APICommons instance before each test to share base url, headers etc..
    test.beforeEach(async () => {
        apiCommons = new APICommons();
        await apiCommons.initialiseRequestContext();
    });

    // Request to create duplicate repository within github
    test("create duplicate git repo", async () => {
        const data = testData.duplicateRepoRequest;
        await apiCommons.getResponse(
            data.requestType,
            data.endpoint,
            data.payload,
        );
        await apiCommons.validateStatusCode(data.expectedStatusCode);
        await apiCommons.validateStatusMessage(data.expectedStatusMessage);
        await apiCommons.validateResponseBody(
            "message",
            data.expectedErrorMessage,
        );
    });

    // Request to create valid repository within github
    test("create valid git repo", async () => {
        const data = testData.validRepoRequest;
        await apiCommons.getResponse(
            data.requestType,
            data.endpoint,
            data.payload,
        );
        await apiCommons.validateStatusCode(data.expectedStatusCode);
        await apiCommons.validateStatusMessage(data.expectedStatusMessage);
        await apiCommons.validateResponseBody("name", data.name);
    });

    // Request to get a repository details
    test("get git repo", async () => {
        const data = testData.getRepoRequest;
        await apiCommons.getResponse(data.requestType, data.endpoint);
        await apiCommons.validateStatusCode(data.expectedStatusCode);
        await apiCommons.validateStatusMessage(data.expectedStatusMessage);
        await apiCommons.validateResponseBody("name", data.name);
    });

    // Request to update duplicate repository within github
    test("update git repo", async () => {
        const data = testData.updateRepoRequest;
        await apiCommons.getResponse(
            data.requestType,
            data.endpoint,
            data.payload,
        );
        await apiCommons.validateStatusCode(data.expectedStatusCode);
        await apiCommons.validateStatusMessage(data.expectedStatusMessage);
        await apiCommons.validateResponseBody("name", data.name);
        await apiCommons.validateResponseBody("private", data.expectedPrivate);
    });

    // Request to create duplicate repository within github
    test("delete git repo", async () => {
        const data = testData.deleteRepoRequest;
        await apiCommons.getResponse(data.requestType, data.endpoint);
        await apiCommons.validateStatusCode(data.expectedStatusCode);
        await apiCommons.validateStatusMessage(data.expectedStatusMessage);
    });
});
