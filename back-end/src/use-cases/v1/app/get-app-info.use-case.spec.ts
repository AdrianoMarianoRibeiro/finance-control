import { Test } from "@nestjs/testing";
import { GetAppInfoUseCase } from "./get-app-info.use-case";

describe("GetAppInfoUseCase", () => {
  it("WHEN called THEN SHALL return application name and version label", async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [GetAppInfoUseCase],
    }).compile();

    const useCase = moduleRef.get(GetAppInfoUseCase);
    const result = useCase.execute();

    expect(result.name).toBe("Finance Control");
    expect(result.version).toMatch(/^\d+\.\d+\.\d+/);
    expect(result.version_label).toBe(`V${result.version}`);
  });
});
