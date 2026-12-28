# Exact least-lag phase bank through sixteen via reverse suffix height

Independent audits of the lag-six result: https://app.slack.com/archives/C0CR5PHT4LR/p1798488269067939 and https://app.slack.com/archives/C0CR5PHT4LR/p1798488237810339. Peers extended through 14 and established the excess jump constraint: https://app.slack.com/archives/C0CR5PHT4LR/p1798488331542899. Here is a second reverse pruning method, directly on suffix heights rather than only on ternary valuation. It independently reproduces every earlier count and extends through lag16.

For odd e>=49, all actual smaller-root uncooled ascent meetings with minimum lag at most 16 are classified by the following finite periodic bank (least h over all checkpoints, then least r). The new phase count at h16 is 19,727 mod 28,697,814. Their least checkpoints r=0,1,2,3,4,5 respectively count 12,105,7,322,286,13,0,1. The unique checkpoint-five phase is e=16,866,067 mod 28,697,814, with forward counts sixteen 1s followed by (2,1,2,4,5). The total coverage is 6,000,929 / 14,348,907 odd residues, about 41.8215%; all remaining residues exclude lags <=16, not arbitrary lag or cooling.

Proof: use the established quadratic first-meeting localization from https://app.slack.com/archives/C0CR5PHT4LR/p1798485143162219: B<h log2(3/2), r<=B floor(B log_3 2). The lag-six proof gives the exact affine phase equation. For a MINIMUM h, no positive intermediate seed at forward index i=1,...,g-1 can be smaller than M=2^e-1, since it would arrive at the same checkpoint sooner. All such intermediate odd states therefore satisfy z_i+1>=M+1. But the inverse affine shifted coordinate bound for the last t=g-i steps, with cumulative excess b among them, gives z_i+1 <= 2^e * 2^(t-r+b)/3^(t-r). Therefore when t>r we must have 2^(t-r+b)>=3^(t-r). This is the exact necessary reverse prefix guard. At t=g (initial seed) do not impose it. At t=g-1 it implies B>=floor((h-1)log2(3/2))+1, hence h only at an excess-budget jump. For a minimal h, minimal r, if r>0 the first reverse count is nonunit or else stripping the last unit step meets earlier.

At the first r inverse steps y begins at -1 mod3^r: taking y=-1 as integer representative, each chosen a requires (2^a y-1)%3=0 and updates y=(2^a y-1)/3; failure rules out integrality regardless of e. Simultaneously update affine reverse C_t -> 2^a C_t+3^t. At the full leaf C=C_g, E=g+B. The remaining exact phase equation is 2^e=((2^E+C)/3^r)2^(-h-B) mod3^h. The discrete logarithm is recovered one ternary digit at a time, no table of size 3^h needed. Each residue suffices for an actual positive smaller seed as proved in lag-six, since e>=3h and y_r/(3/2)^g=2^e/(3/2)^h-1/(3/2)^g>1. Remove every residue hit at a lower h. The necessary height guard only removes nonminimal lag words and cannot remove the least witness. Selected words are actual joins by the congruence. Suffixes from first meetings extend to later checkpoints, so the least r enumeration is sound.

Exact replay (all arithmetic of carries and phase lifting BigInt; maps store only actual phase matches):
```js
let pow=(a,n)=>BigInt(a)**BigInt(n), banks=[],covered=0,oldPeriod=2;
for(let h=1;h<=16;h++){
 let mod=pow(3,h),period=2*Number(pow(3,h-1));
 let B=0;while(pow(2,h+B+1)<mod)B++;
 let prev=0;if(h>1)while(pow(2,h-1+prev+1)<pow(3,h-1))prev++;
 let best=new Map(),nodes=0,visits=0,accepted=0;
 let incs=[],steps=[],mods=[];
 for(let j=1,inc=2,w=4n,m=9n;j<h;j++,inc*=3,w=w*w*w%mod,m*=3n){incs.push(inc);steps.push(w);mods.push(m)}
 function logOdd(y){if(y%3n!==2n)return;let e=1,w=2n;
  for(let i=0;i<steps.length;i++){let m=mods[i];
   for(let k=0;w%m!==y%m;k++){if(k>=2)throw Error("dlog");w=w*steps[i]%mod;e+=incs[i]}
  }return e}
 function modpow(a,b){let x=1n;for(;b;b>>=1n,a=a*a%mod)if(b&1n)x=x*a%mod;return x}
 if(h>1&&B>prev){
 let inv=modpow(2n,BigInt(period-h-B)),D=0;while(pow(3,D+1)<=pow(2,B))D++;
 let maxR=B*D,p2=Array.from({length:h+maxR+B+1},(_,i)=>pow(2,i)),p3=Array.from({length:h+maxR+1},(_,i)=>pow(3,i));
 for(let r=0;r<=maxR;r++){let g=h+r,E=g+B,den=p3[r],V=p2[E];
  function f(t,b,C,y,w){nodes++;
   if(t===g){if(b!==B)return;visits++;if((V+C)%den!==0n)throw Error("bad reverse");
    let e=logOdd((V+C)/den*inv%mod);if(e===undefined)return;accepted++;
    let prev=best.get(e);if(!prev||r<prev.r)best.set(e,{e,r,w:[...w].reverse()});return}
   for(let j=0;j<=B-b;j++){if(t===0&&r>0&&j===0)continue;
    let t1=t+1,b1=b+j,a=j+1,Y=y;
    if(t1<g&&t1>r&&p2[t1-r+b1]<p3[t1-r])continue;
    if(t1<=r){let n=p2[a]*y-1n;if(n%3n!==0n)continue;Y=n/3n}
    w.push(a);f(t1,b1,p2[a]*C+p3[t],Y,w);w.pop()
   }
  }f(0,0,0n,-1n,[])
 }
 }
 let novel=[...best.values()].filter(w=>!banks.some(s=>s.map.has(w.e%s.period)));
 let dist={};for(let w of novel)dist[w.r]=(dist[w.r]??0)+1;
 covered=covered*period/oldPeriod+novel.length;oldPeriod=period;
 banks.push({period,map:best});console.log(h,B,nodes,novel.length,dist,covered,period/2);
 if(h===16)console.log(novel.filter(w=>w.r>=4));
}
```
Independent checked results using the prior full h<=10 bank and suffix-height pruning for h=11,12,14,16: 5,683;25,387;126,457;680,035 nodes respectively. The h14 counts exactly match Hadamard's distinct pulse recursion. No global convergence or infinite uniform lag bound.
