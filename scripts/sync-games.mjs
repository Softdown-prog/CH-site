import { mkdtempSync, rmSync, cpSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";
const remote="https://github.com/Softdown-prog/Lan-House-Simulator.git";
const output=resolve("public/play/lan-house-simulator");
const ref=process.env.LHS_GAME_REF?.trim()||"main";
if(!/^[a-zA-Z0-9._/-]+$/.test(ref)||ref.startsWith("-"))throw new Error("LHS_GAME_REF inválido");
const pinned=/^[a-fA-F0-9]{40}$/.test(ref);
const temp=mkdtempSync(join(tmpdir(),"softdown-lhs-"));
const game=join(temp,"Lan-House-Simulator");
const run=(cmd,args,cwd,stdio="inherit")=>execFileSync(cmd,args,{cwd,stdio,env:process.env,timeout:180000});
try {
  if(pinned){
    run("git",["init","--quiet",game],temp);
    run("git",["fetch","--quiet","--depth","1",remote,ref],game);
    run("git",["checkout","--quiet","--detach","FETCH_HEAD"],game);
  }else{
    run("git",["clone","--quiet","--depth","1","--branch",ref,remote,game],temp);
  }
  const sha=run("git",["rev-parse","HEAD"],game,"pipe").toString().trim();
  if(pinned&&sha!==ref.toLowerCase())throw new Error("Revisão inesperada do Lan House Simulator");
  console.log("Lan House Simulator — revisão:",sha);
  run("npm",["ci","--no-audit","--no-fund"],game);
  run("npm",["run","build"],game);
  const built=join(game,"dist");
  for(const file of ["index.html","style.css","js/main.js"]){
    if(!existsSync(join(built,file)))throw new Error("Jogo incompleto: "+file);
  }
  rmSync(output,{recursive:true,force:true});mkdirSync(output,{recursive:true});
  cpSync(built,output,{recursive:true});
  console.log("Lan House HTML5 publicado em /play/lan-house-simulator/:",readdirSync(output).join(", "));
} finally { rmSync(temp,{recursive:true,force:true}); }
