// Raw-text scanner (no JSON.parse object graph): path-trie columns, flat
// id/cell storage, monotonic-rank gap emission, one pieces join. Numbers
// and arrays are copied as canonical input text (rules guarantee the form).
const fs=require('fs');
const nm=fs.readdirSync('/input')[0],f='/input/'+nm,out='/output/'+nm.slice(0,-3)+'.out';
const s=fs.readFileSync(f,'utf8'),L=s.length;
const cols=[],colId=Object.create(null);
const nPath=[''],nChild=[Object.create(null)],nCol=[-1];
function q(t){
 if(t.indexOf('"')>=0)return '"'+t.replaceAll('"','""')+'"';
 return t.indexOf(',')>=0||t.indexOf('\n')>=0||t.indexOf('\r')>=0?'"'+t+'"':t;
}
let i=0;
const ids=[],cells=[],rowStart=[0];
function ws(){let c;while(i<L&&((c=s.charCodeAt(i))===32||c===10||c===9||c===13))i++;}
function str(){
 const a=i+1,j=s.indexOf('"',a),seg=s.slice(a,j);
 if(seg.indexOf('\\')<0){i=j+1;return seg;}
 let k=a;
 while(true){const c=s.charCodeAt(k);if(c===92)k+=2;else if(c===34)break;else k++;}
 const t=JSON.parse(s.slice(i,k+1));i=k+1;return t;
}
function obj(nid){
 i++;if(s.charCodeAt(i)<=32)ws();
 if(s.charCodeAt(i)===125){i++;return;}
 const ch=nChild[nid];
 while(true){
  if(s.charCodeAt(i)<=32)ws();
  const k=str();let c=ch[k];
  if(c===undefined){c=nPath.length;ch[k]=c;nPath.push(nid?nPath[nid]+'.'+k:k);nChild.push(Object.create(null));nCol.push(-1);}
  if(s.charCodeAt(i)<=32)ws();
  i++; // ':'
  if(s.charCodeAt(i)<=32)ws();
  const ch0=s.charCodeAt(i);
  if(ch0===123){obj(c);}
  else{
   let id=nCol[c];
   if(id<0){const p=nPath[c];id=colId[p];if(id===undefined){id=cols.length;colId[p]=id;cols.push(p);}nCol[c]=id;}
   ids.push(id);
   if(ch0===34)cells.push(q(str()));
   else if(ch0===91){
    const a=i;let d=0;
    while(i<L){const cc=s.charCodeAt(i);
     if(cc===34){i++;while(i<L){const q2=s.charCodeAt(i);if(q2===92)i+=2;else if(q2===34){i++;break;}else i++;}continue;}
     if(cc===91||cc===123)d++;
     else if(cc===93||cc===125){d--;if(d===0){i++;break;}}
     i++;
    }
    let raw=s.slice(a,i);
    if(raw.indexOf(' ')>=0||raw.indexOf('\n')>=0||raw.indexOf('\t')>=0||raw.indexOf('\r')>=0){
     let r='',j=0;const m=raw.length;
     while(j<m){const cc=raw.charCodeAt(j);
      if(cc===34){let e=j+1;while(e<m){const q2=raw.charCodeAt(e);if(q2===92)e+=2;else if(q2===34){e++;break;}else e++;}r+=raw.slice(j,e);j=e;}
      else if(cc===32||cc===10||cc===9||cc===13)j++;
      else{r+=raw[j];j++;}
     }
     raw=r;
    }
    cells.push(q(raw));
   }
   else if(ch0===116){i+=4;cells.push('true');}
   else if(ch0===102){i+=5;cells.push('false');}
   else if(ch0===110){i+=4;cells.push('');}
   else{
    const a=i;
    while(i<L){const cc=s.charCodeAt(i);if(cc===44||cc===125||cc<=32)break;i++;}
    cells.push(s.slice(a,i));
   }
  }
  if(s.charCodeAt(i)<=32)ws();
  if(s.charCodeAt(i)===44){i++;continue;}
  i++;return;
 }
}
if(s.charCodeAt(i)<=32)ws();
i++;if(s.charCodeAt(i)<=32)ws();
if(s.charCodeAt(i)!==93){
 while(true){
  if(s.charCodeAt(i)<=32)ws();
  obj(0);rowStart.push(ids.length);
  if(s.charCodeAt(i)<=32)ws();
  if(s.charCodeAt(i)===44){i++;continue;}
  break;
 }
}
const sorted=cols.slice().sort(),rank=new Int32Array(cols.length);
for(let k=0;k<sorted.length;k++)rank[colId[sorted[k]]]=k;
const n=cols.length,R=rowStart.length-1,parts=[sorted.map(q).join(','),'\n'];
const runs=['',','],run=k=>runs[k]||(runs[k]=','.repeat(k));
let scratch=new Float64Array(1024);
for(let r2=0;r2<R;r2++){
 const a=rowStart[r2],b=rowStart[r2+1],m=b-a;
 if(n===0||m===0){parts.push(n?run(n-1):'','\n');continue;}
 // monotonic rank check
 let mono=true,prev=-1;
 for(let j=a;j<b;j++){const rk=rank[ids[j]];if(rk<=prev){mono=false;break;}prev=rk;}
 if(mono){
  prev=-1;
  for(let j=a;j<b;j++){const rk=rank[ids[j]];parts.push(run(rk-prev-(prev<0?1:0)),cells[j]);prev=rk;}
  parts.push(run(n-1-prev),'\n');
 }else if(m*4>=n){
  const arr=new Array(n).fill('');
  for(let j=a;j<b;j++)arr[rank[ids[j]]]=cells[j];
  parts.push(arr.join(','),'\n');
 }else{
  if(m>scratch.length)scratch=new Float64Array(m*2);
  const keys=scratch.subarray(0,m);
  for(let j=0;j<m;j++)keys[j]=rank[ids[a+j]]*m+j;
  keys.sort();
  prev=-1;
  for(let j=0;j<m;j++){const key=keys[j],rk=Math.floor(key/m),idx=key-rk*m;
   parts.push(run(rk-prev-(prev<0?1:0)),cells[a+idx]);prev=rk;}
  parts.push(run(n-1-prev),'\n');
 }
}
fs.writeFileSync(out,parts.join(''));
process.exit(0);
