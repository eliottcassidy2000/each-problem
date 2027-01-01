# S76: all 12,441 bounded one-far rows close at the canonical caps

The archived [S76 corrected period-max/Boolean bridge](https://github.com/eliottcassidy2000/math/commit/697801c57ed38046afe69c076dbdc6ea0794a311) kept only 135 high-plateau bases with complete scans and delegated the actual high-period maxima to other scripts. The [actual period-max script](https://github.com/eliottcassidy2000/math/blob/697801c57ed38046afe69c076dbdc6ea0794a311/04-computation/lrc14_periodmax_type_bridge_codex_20260621.py) gives canonical caps 2243/5880,1979/4004,55/91,66/91,6/7 for k=8,...,12. The coordinate overlay distinguishes the older strict k10 cap 4/7; we use the canonical cap only. This is a direct completion of the bounded-base single-far ledger using [S75's exact CRT star compiler](https://github.com/eliottcassidy2000/each-problem/commit/4be8aee670de7667569f168fbbbe10477fb41a49), not an asserted general wide-case reduction or proof of LRC.

## Exact result

For EVERY B={0} union any k−2 distinct elements of {1,...,14}, k=8,...,12, and EVERY integer w>=15,
p0(B∪{w}) < cap_k.
No primitive normalization or period cutoff is imposed. p0 means actual anchored seven-sector full coverage.

Proof: let D=lcm(7e:e∈B,e>0), p0num and p1num the total integer lengths of cells missing 0 or exactly 1 of the six named nonzero sectors on the denominator-D grid. The plateau Phi=(7*p0num+p1num)/(7D). One-far exact Abel identity is p0(B∪{w})=Phi+S_B(w)/w. In 7D integer numerator units G0 has range [0,6D/7]. Let V be the number of maximal consecutive intervals having a single fixed missing sector. Then the cheap rigorous bound numerator S_max<=6D V/7. If cap=C/Q, the margin in denominator Q*7D is m=C*7D−Q*(7*p0num+p1num). Test Q*6D*V/7 <15m. If this fails, compute the EXACT signed maximum numerator Smax by the S75 CRT star algorithm and test Q*Smax<15m. Every comparison is strict and every m is positive because both tests have nonnegative left side. (The star max is nonnegative since w=0 yields S=0.) Therefore every tested row closes for all w>=15, not merely w in a finite period.

Complete results, in order k / total rows / cheap arc certificate / exact CRT star / failures:
8  3003  2316  687   0
9  3432   862 2570   0
10 3003   216 2787   0
11 2002   137 1865   0
12 1001   204  797   0
Total 12441, 3735 cheap, 8706 exact star, zero failures. No finite-head fallback was required. All endpoint intervals were actually generated; no selection using the Boolean-type score. The source's skipped large-period rows no longer create a gap in this branch.

In particular the k9 dilated AP has exact max numerator 72240 on 7D=41160, D=5880; margin numerator 21780024 in 4004*41160, so Smax/margin=72240*4004/21780024≈13.280470214 <15. The record also contained high-pressure k11 B=(0,3,7,8,9,10,11,12,13,14), D=2522520, Smax=60573951/(7D), canonical margin numerator 564682937 in 91*7D, well below threshold. The ratio summaries are diagnostic, not required for the exact inequality.

## Self-contained exact replay (JavaScript)

All integers in the cell and CRT evaluations, including products in predicate comparisons, are below 2^53; no floating point ranking or tolerance decides pass/fail. Integer division of exact multiples is safe. Remainders and sector floors are exact on these bounded integers. 
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function lcm(a,b){return a/gcd(a,b)*b}
function* comb(n,k,start=1,a=[]){
  if(!k){yield a;return}
  for(let i=start;i<=n-k+1;i++)
    yield*comb(n,k-1,i+1,[...a,i])
}
function packet(B){
  let D=1;
  for(let e of B)if(e)D=lcm(D,7*e);
  let set=new Set([0,D]);
  for(let e of B)if(e)for(let j=1;j<7*e;j++)set.add(j*D/(7*e));
  let P=[...set].sort((a,b)=>a-b), terms=new Map(),p0=0,p1=0,V=0,last=0;
  for(let i=1;i<P.length;i++){
    let lo=P[i-1],hi=P[i],m=0;
    for(let e of B){
      let s=Math.floor(7*(e*(lo+hi)%(2*D))/(2*D));
      if(s)m|=1<<(s-1)
    }
    let miss=63^m, now=0;
    if(!miss)p0+=hi-lo;
    if(miss&&(miss&(miss-1))===0){
      p1+=hi-lo; now=1+Math.log2(miss);
      if(now!==last)V++;
      for(let [z,sg] of [[lo,-1],[hi,1]]){
        let g=gcd(z,D),a=z/g,d=D/g,k=[a,d,now].join();
        terms.set(k,(terms.get(k)||0)+sg)
      }
    }
    last=now
  }
  return {D,p0,p1,V,arr:[...terms].filter(x=>x[1]).map(([k,v])=>{
    let [a,d,s]=k.split(",").map(Number);return {a,d,s,v}
  })}
}
function maxStar({D,arr}){
  let mods=[7,2,3,5,11,13].map(p=>{
    let x=1;while(D%(x*p)===0)x*=p;return x
  });
  let crt=mods.map(m=>{
    if(m===1)return 0;
    let a=D/m;
    for(let b=1;b<m;b++)if(a*b%m===1)return a*b;
    throw Error("no inverse")
  });
  let banks=Array.from({length:5},()=>[]);
  for(let t of arr){
    let leaf=[];
    for(let j=2;j<6;j++)if(gcd(t.d,mods[j])>1)leaf.push(j);
    if(leaf.length>1)throw Error("multi leaf");
    banks[leaf.length?leaf[0]-1:0].push(t)
  }
  function ev(bank,w){
    let z=0;
    for(let t of bank){
      let r=((w*t.a*(D/t.d)-t.s*(D/7))%D+D)%D;
      z+=t.v*(r<D/7?6*r:D-r)
    }
    return z
  }
  let mx=-Infinity;
  for(let x=0;x<mods[0];x++)for(let y=0;y<mods[1];y++){
    let w=(crt[0]*x+crt[1]*y)%D, hi=ev(banks[0],w);
    for(let j=2;j<6;j++){
      let a=-Infinity;
      for(let z=0;z<mods[j];z++)
        a=Math.max(a,ev(banks[j-1],(w+crt[j]*z)%D));
      hi+=a
    }
    mx=Math.max(mx,hi)
  }
  return mx
}
const caps={8:[2243,5880],9:[1979,4004],10:[55,91],11:[66,91],12:[6,7]};
for(let k=8;k<=12;k++){
  let cheap=0,exact=0,fail=0,[C,Q]=caps[k];
  for(let b of comb(14,k-2)){
    let v=packet([0,...b]),{D,V,p0,p1}=v;
    let m=C*7*D-Q*(7*p0+p1);
    if(Q*6*(D/7)*V<15*m){cheap++;continue}
    exact++;if(Q*maxStar(v)>=15*m)fail++;
  }
  console.log(k,cheap+exact,cheap,exact,fail)
}
```

This is a finite exact computational certificate on the *complete* named bounded-base bank of the canonical one-far branch, and it improves the 135-row source scout. It is not formalized in Lean. The older stricter cap, multiple far elements, the near-cap decomposition, and the lonely-runner implication are separate. In particular no universal result about a row of arbitrary integer span follows merely because the bounded stage is now fully checked.
