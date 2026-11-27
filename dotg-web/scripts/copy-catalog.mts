import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const directory = resolve(dirname(fileURLToPath(import.meta.url)), "../src/content/copy");
const check = process.argv.includes("--check");
const titles: Record<string, string> = {
  home: "홈 화면",
  club: "동아리 소개",
  "public-pages": "공개 페이지 · 검색/공유 정보 · 로딩/오류",
  layout: "상단/하단 메뉴 · 관리자 메뉴",
  config: "메뉴 이름 · 사이트/연락처/SNS 기본값",
  projects: "프로젝트 · 다운로드 · 관리 폼",
  notices: "공지사항 · 관리 폼",
  profiles: "동아리원 · 관리 폼",
  recruitment: "모집 안내 · 관리 폼",
  "game-social": "회원가입/로그인 · 프로필 · 친구 · 게임 방",
  "game-api": "계정/게임 API 안내 및 오류",
  auth: "관리자 로그인",
  admin: "관리자 대시보드",
  "admin-pages": "관리자 페이지",
  settings: "사이트 설정 · 연락처 · SNS · 이미지 관리",
  shared: "공통 안내 · 날짜 · 이미지 검증",
  demo: "개발 환경 샘플 데이터",
};

function escapeCell(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll("|", "&#124;")
    .replaceAll("`", "&#96;").replaceAll("\r\n", "\n")
    .replaceAll("\n", "<br>");
}

const sections: string[] = [];
const links: string[] = [];
let total = 0;
for (const [group, title] of Object.entries(titles)) {
  const fileName = `${group}.ts`;
  const text = readFileSync(resolve(directory, fileName), "utf8");
  const file = ts.createSourceFile(fileName, text, ts.ScriptTarget.Latest, true);
  const statement = file.statements.find(ts.isVariableStatement);
  const declaration = statement?.declarationList.declarations[0];
  const initializer = declaration?.initializer;
  const table = initializer && ts.isAsExpression(initializer) ? initializer.expression : initializer;
  if (!table || !ts.isObjectLiteralExpression(table)) throw new Error(`Invalid copy table: ${fileName}`);
  const lines = [`## ${title}`, "", `편집: [${fileName}](./${fileName})`, ""];
  let count = 0;
  const seen = new Set<string>();
  for (const section of table.properties) {
    if (!ts.isPropertyAssignment(section) || !ts.isObjectLiteralExpression(section.initializer)) {
      throw new Error(`Expected a section of strings in ${fileName}`);
    }
    const sectionName = section.name.getText(file);
    const source = section.getFullText(file).match(/\/\/ (src\/[^\r\n]+)/)?.[1];
    lines.push(`### ${sectionName}`, "");
    if (source) lines.push(`사용 위치: [${source}](../../../${encodeURI(source).replaceAll("(", "%28").replaceAll(")", "%29")})`, "");
    lines.push("| 문구 키 | 현재 문구 | 치환 항목 |", "| --- | --- | --- |");
    for (const property of section.initializer.properties) {
      if (!ts.isPropertyAssignment(property) || !ts.isStringLiteral(property.initializer)) {
        throw new Error(`Only string values are allowed in ${fileName}.${sectionName}`);
      }
      const key = `${sectionName}.${property.name.getText(file)}`;
      if (seen.has(key)) throw new Error(`Duplicate copy key: ${fileName}.${key}`);
      seen.add(key);
      const value = property.initializer.text;
      const placeholders = [...new Set([...value.matchAll(/\{([A-Za-z][A-Za-z0-9]*)\}/g)].map(match => match[0]))];
      const line = file.getLineAndCharacterOfPosition(property.getStart(file)).line + 1;
      lines.push(`| [${key}](./${fileName}#L${line}) | ${escapeCell(value)} | ${placeholders.join(", ") || "—"} |`);
      count++;
    }
    lines.push("");
  }
  total += count;
  links.push(`| [${fileName}](./${fileName}) | ${title} | ${count} |`);
  sections.push(lines.join("\n"));
}
const unexpected = readdirSync(directory).filter(file => file.endsWith(".ts") && file !== "format.ts" && !Object.hasOwn(titles, file.slice(0, -3)));
if (unexpected.length) throw new Error(`Add new tables to copy-catalog.mts: ${unexpected.join(", ")}`);

const output = [
  "# 화면 문구 전체 목록", "",
  "이 표는 같은 폴더의 TypeScript 문구 파일에서 자동 생성됩니다. **문구 키를 클릭해 원본 파일의 값만 수정하세요.** 이 문서를 직접 고쳐도 화면에는 반영되지 않습니다.", "",
  "수정 후 `pnpm copy:catalog`로 표를 갱신합니다. [편집 방법과 DB 콘텐츠 안내](./README.md)", "",
  `총 **${total}개** 문구 · **${Object.keys(titles).length}개** 테이블`, "",
  "| 편집 파일 | 화면/용도 | 문구 수 |", "| --- | --- | ---: |", ...links, "", ...sections,
].join("\n");
const outputPath = resolve(directory, "CATALOG.md");
if (check) {
  if (readFileSync(outputPath, "utf8") !== output) {
    console.error("문구 목록이 최신 상태가 아닙니다. pnpm copy:catalog를 실행해 주세요.");
    process.exitCode = 1;
  } else console.log(`문구 목록 확인 완료: ${total}개`);
} else {
  writeFileSync(outputPath, output);
  console.log(`문구 목록 갱신 완료: ${total}개 → src/content/copy/CATALOG.md`);
}
