// Exact physical-run dynamic programming for Erdős #592 coordination.
// Run: node coordination-frontier.mjs
// Free heights are encoded by 0; the maximal legal height is optimal for feasibility.
const check=function check(w,q=4, wantCost=false) {
 const t=[0,0,...w,0,0],m=t.length, pairs=[[0,1],[0,2],[1,2]];
 const base=m+1,N=base*base*base*8*4;
 const memo=new Int16Array(N); memo.fill(-2);
 function dfs(i,j,k,mask,last) {
   if(i===m&&j===m&&k===m&&mask===7)return 0;
   let key=((((i*base+j)*base+k)*8+mask)*4+last);
   if(memo[key]!==-2)return memo[key];
   let best=32767;const counts=[i,j,k];
   for(let a=0;a<3;a++) if(a!==last) {
     let nc=counts.slice(),nm=mask,h=q,newbits=0,incident=[],good=true;
     for(let p=0;p<3;p++)if(pairs[p].includes(a)) {
       let c=counts[p],old=c===0?-1:pairs[p][(c-1)%2];
       if(old!==a){
          if(c&&!(mask>>p&1)){good=false;break;}
          if(c===m||pairs[p][c%2]!==a){good=false;break;}
          nc[p]++;nm&=~(1<<p);newbits++;
       }
       let req=t[nc[p]-1];
       if(req)h=Math.min(h,req);
       incident.push(p);
     }
     if(!good||newbits===0)continue;
     for(let p of incident){let req=t[nc[p]-1];if(!req||req===h)nm|=1<<p;}
     let cost=dfs(...nc,nm,a);
     if(cost<32767){best=Math.min(best,cost+newbits-1);if(!wantCost)break;}
   }
   memo[key]=best;return best;
 }
 const v=dfs(0,0,0,0,3);
 return v===32767?null:v-3;
};
function packed(n,q,fn){
  let a=Array(n).fill(0);
  function rec(i,mask){
    if(i===n){
      if(mask!==(1<<q)-1)return;
      let s=a.join(""),rev=a.slice().reverse().join("");
      if(s<=rev)fn(s,a.slice());
      return;
    }
    if(q-mask.toString(2).replaceAll("0","").length>n-i)return;
    for(let j=1;j<=q;j++){a[i]=j;rec(i+1,mask|(1<<(j-1)))}
  }
  rec(0,0);
}
for(const [n,q] of [[5,4],[5,5],[7,4],[7,5],[7,6],[7,7],[9,4]]){
 let count=0,bad=[],minimal=[];
 packed(n,q,(s,a)=>{
   count++;
   if(check(a,q,false)===null){
     bad.push(s);
     if(!Array.from({length:q-1},(_,i)=>i+1).some(i=>check(a.map(x=>x>i?x-1:x),q-1,false)===null))minimal.push(s);
   }
 });
 console.log(JSON.stringify({n,q,count,bad:bad.length,palindromic:bad.filter(s=>s===s.split("").reverse().join("")).length,minimal: minimal.length,first:bad.sort()[0]??null,minimalWords:minimal.sort()}));
}
