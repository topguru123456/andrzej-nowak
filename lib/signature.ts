import { profile } from "@/lib/profile";

const font = "Georgia,'Iowan Old Style','Palatino Linotype',Palatino,serif";
const sans = "Arial,Helvetica,sans-serif";
const ink = "#141413";
const mute = "#8a8478";
const line = "#e4dfd4";
const accent = "#ff4d1f";

const link = `color:${ink};text-decoration:underline;text-underline-offset:3px;`;

/** Email-safe fragment. Tables and inline styles only, so it survives Gmail and Outlook. */
export const signatureHtml = `<table role="presentation" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;background-color:#ffffff;">
  <tr>
    <td style="padding:2px 0 0 0;font-family:${font};">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;">
        <tr>
          <td valign="bottom" style="padding:0;font-family:${font};font-size:24px;line-height:28px;color:${ink};">Andrzej Nowak</td>
          <td valign="bottom" style="padding:0 0 6px 6px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr>
              <td width="7" height="7" bgcolor="${accent}" style="width:7px;height:7px;background-color:${accent};font-size:0;line-height:0;">&nbsp;</td>
            </tr></table>
          </td>
        </tr>
      </table>
      <div style="font-family:${sans};font-size:11px;line-height:16px;letter-spacing:0.16em;color:${mute};padding-top:8px;">SENIOR FULL-STACK ENGINEER&nbsp;&nbsp;·&nbsp;&nbsp;WARSAW</div>
      <div style="font-family:${font};font-style:italic;font-size:16px;line-height:23px;color:${ink};padding-top:9px;">You talk to the person who writes the code.</div>
    </td>
  </tr>
  <tr>
    <td height="16" style="height:16px;font-size:0;line-height:0;">&nbsp;</td>
  </tr>
  <tr>
    <td height="1" bgcolor="${line}" style="height:1px;background-color:${line};font-size:0;line-height:0;">&nbsp;</td>
  </tr>
  <tr>
    <td height="14" style="height:14px;font-size:0;line-height:0;">&nbsp;</td>
  </tr>
  <tr>
    <td style="padding:0;font-family:${sans};font-size:13px;line-height:20px;color:${ink};">
      <a href="mailto:${profile.email}" style="${link}">${profile.email}</a>
    </td>
  </tr>
  <tr>
    <td style="padding:4px 0 0 0;font-family:${sans};font-size:13px;line-height:20px;color:${ink};">
      <a href="${profile.site}" style="${link}">andrzejnowak.dev</a><span style="color:${line};">&nbsp;&nbsp;·&nbsp;&nbsp;</span><a href="${profile.contra}" style="${link}">Contra</a><span style="color:${line};">&nbsp;&nbsp;·&nbsp;&nbsp;</span><a href="${profile.github}" style="${link}">GitHub</a>
    </td>
  </tr>
</table>`;

export const signatureText = `Andrzej Nowak
Senior full-stack engineer, Warsaw

You talk to the person who writes the code.

${profile.email}
${profile.site}
${profile.contra}
${profile.github}`;
