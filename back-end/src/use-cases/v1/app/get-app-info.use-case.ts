import { Injectable } from "@nestjs/common";
import {
  formatVersionLabel,
  getAppName,
  getAppVersion,
} from "@/common/app/app-version";

export type AppInfoDto = {
  name: string;
  version: string;
  version_label: string;
};

@Injectable()
export class GetAppInfoUseCase {
  execute(): AppInfoDto {
    const version = getAppVersion();

    return {
      name: getAppName(),
      version,
      version_label: formatVersionLabel(version),
    };
  }
}
