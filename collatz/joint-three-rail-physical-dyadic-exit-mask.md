# Joint physical dyadic exit mask for X−1, X−5, X−17

Companion to the [all-phase 17 exit majority](./seventeen-all-phase-physical-exit-majority.md), commit 944c3cc14a5a6b1ee8601b3c53b34b1e96c8aa13, and the [long −1 residual optimizer](./minus-one-residual-dyadic-optimum-and-mask.md). This is a different question from the joint *ternary* corridor avoidance theorem: after the marked finite corridors actually exit, use one shared dyadic address q to test exact smaller-source contacts. No independence of the three masks is assumed.

Fix an integer b>=1 and positive odd q, with X=2^{33b+1}q. The marked starts x_p=X−p, p∈{1,5,17}, follow their rising negative-reference rail through lengths J_p=33b,22b,21b, respectively, each with total exponent33b. At the terminal the state is Y_p=2P_p−p, P_p=3^{J_p}q. The first exit valuation a>=2 is forced; its dyadic denominator exponent E=a−1 is at least1. We use the same formal numerator update and exact alternate-cycle contacts as in the companion.

## 1. Literal exit address, no independence

After a tail of length t and total exponent E+1, the negative reference is H/2^E and the physical terminal is

    u=(3^t P_p+H)/2^E.

It is odd precisely on the literal address class

    P_p ≡ 3^{−t}(2^E−H) mod2^{E+1}.

This is the unique exact parity-word cylinder: the full affine map evaluated at that congruence has odd terminal, and backward over the odd 2-adic integers preserves every recorded exact valuation. Equivalently the usual accelerated word cylinder of modulus2^{E+2} in Y_p maps to this class modulo2^{E+1} in P_p. Thus an actual contact prefix marks *one* class of odd P_p, with normalized mass2^{-E}; not independent bits from neighboring starts.

If an alternate tail of length t' from an arbitrary ending phase has the same (H,E), expected periodic first exponent a_ref, take an alternate periodic prefix of length J'=J_p+t−t'. Its cost C(prefix) is computed on the corresponding cycle ending at that phase. The exact saving is

    Δ=33b−C(prefix)+1−a_ref.

When Δ>=1 and J'>=0, the common terminal residue gives a legal positive odd alternate source, with x'+p'=2^{-Δ}X. It is smaller than x_p since X is ample and all phase magnitudes ≤91. This works regardless of whether p' is one of the other two original marked starts; generally X' is different.

The maximum alternate tail length at each (phase,H,E) is sufficient for this test, since a shorter periodic prefix costs less. At E<=18 and b>=1, all J_p>=21, so the longest available candidate never makes J' negative.

For p=1, high first exit actual a>=3 is credited to the two-tail self-contact (a) versus (2,a−2); this marks P1≡3 mod4. For p=17, high first a>=5 (denominator E>=4) is credited to the separate [high-valuation switch](https://github.com/eliottcassidy2000/each-problem/commit/d7718d29), marking P17≡3 mod16. Neither high tail needs continuation. We explore **all** p=5 first exit labels through E=18. A simple check also gives a same-cycle high guard there: actual a>=5, reference −7/2^{a−1}, meets alternate phase7 tail (5,a−4), first overshoot from phase7 expected exponent2, total a+1 but one shorter periodic prefix costing two fewer valuations. This saves1. The replay below conservatively includes that guard only through its denominator cap, not a separate all-depth mark.

## 2. Exact shared-q results through E18

For each p,b form the physical dyadic terminal-prefix mask on odd P_p, pruned at first successful contact. Then pull it back by multiplication by 3^{J_p} mod2^19 to the *same* odd q residues. There are 2^18=262144 odd classes. Assign each q one of eight possible masks indexed by caught bits (bit0=p1, bit1=p5, bit2=p17). The exact counts in mask order 0 through7 are:

    b=1:  41175,19035,27682,38791,23303,15785,25654,70719
    b=2:  18245,36967,49455,19663, 7539,39073,42575,48627
    b=3:  39724,10695,28941,43471,24251,28104,24898,62060
    b=4:  11797,26973,53956,29707,18951,45238,33110,42412
    b=6:  19699,29965,46429,26155, 7795,45557,43891,42653
    b=8:  12979,29468,53545,26256,16532,44037,34758,44569
    b=12: 16687,30733,49515,25313,13149,42447,38463,45837

The number of q addresses where at least one marked start has acquired a certified strictly smaller coalescing source is respectively

    220969,243899,222420,250347,242445,249165,245457.

These are exact shared-q cylinder counts, between 84% and 95.5%, for the seven displayed physical b values. They do not prove that any given one of the three starts is non-minimal on all q. The first and last bins distinguish no detected smaller visit from all three detected visits; mask incidence is not stochastic independence.

The individual p=5 mask, for these b values, has numerators 162846,160320,159370,159185,159128,159128,159128, all exceeding half. These are actual low/mixed exits rather than a stable large-k collar.

## 3. Exact divergence of the shared −1 and −17 exit labels

There is a direct structural reason to preserve the shared address. If the two marked tails from p1 andp17 share the same literal valuation prefix through t exit steps, their reference numerators differ by 24·3^{t−1} at every such step, because the initial numerator difference is24 and the common update is H→3H+2^E. Their scaled physical states satisfy

    2^E(u_1−3^{12b}u_17)=H_1−3^{12b}H_17.

Since 3^{12b}−1 is divisible by16 and the numerators are odd, the right side has valuation exactly3. The actual states u_1,u_17 are both odd, so their difference after odd scaling must be even. Hence E<=2. No common full exit-prefix label of denominator depth E>=3 can occur, independently of q,b.

If the −1 root passes its high first-exit guard, its first exit is a=2. As J_1−J_17=12b is even, P1≡P17 mod4 and the −17 first exit is also a=2. Their next valuation exponents are either both1 or unequal with minimum2: the expressions after the first exit are (9P_1−1)/2, (9P_17−73)/2 before taking the next valuation, and their scaled difference has valuation exactly2. If they both next choose1, their third exponents cannot agree. Thus the literal shared word must split within three dyadic denominator digits. This does not claim that split labels are independent or that either root automatically has a smaller competitor.

## 4. Exact replay

```js
const R=18,N=2**R,Q=2*N,Bs=[1,2,3,4,6,8,12],
 ps=[1,5,17],js=[33,22,21],
 cs=[1,7,5,25,37,55,41,61,91,17],ar=[1,1,2,1,1,1,2,1,1,4],
 A=[1,1,1,2,1,1,4];
function cost(j,J){
 if(J<0)return Infinity;
 if(j===0)return J;
 if(j<=2)return Math.floor(J/2)*3+(J%2?(j===1?2:1):0);
 let i=j-3,S=Math.floor(J/7)*11;
 for(let k=1;k<=J%7;k++)S+=A[(i-k+7)%7];
 return S;
}
let tasks=Bs.flatMap(b=>ps.map((p,i)=>({b,p,i,J:js[i]*b,ev:new Map(),mask:new Uint8Array(N)})));
for(let t of tasks){
 if(t.p===1)for(let k=1;k<N;k+=2)t.mask[k]=1;
 if(t.p===17)for(let k=1;k<N;k+=8)t.mask[k]=1;
}
let ext=cs.map(()=>new Map());
for(let E=1;E<=R;E++){
 let banks=cs.map((c,j)=>{
   let m=new Map(ext[j]);if(!m.has(-c))m.set(-c,1);return m;
 });
 let M=2**(E+1),inv=(M%3===1?(2*M+1)/3:(M+1)/3),pw=[1];
 for(let t=1;t<=E;t++)pw.push(pw[t-1]*inv%M);
 for(let task of tasks){
   let {p,b,J,ev,mask}=task,cur=new Map(ev);
   if(p===5||p===1&&E===1||p===17&&E<=3){
     let c=p===1?1:p===5?7:25;cur.set(-c*32+1,1);
   }
   for(let[k,mult]of cur){
     let t=((k%32)+32)%32,H=(k-t)/32,ok=false;
     for(let j=0;j<10;j++){
       let tt=banks[j].get(H);
       if(tt!==undefined&&33*b-cost(j,J+t-tt)+1-ar[j]>0){ok=true;break}
     }
     if(ok){
       let r=(((2**E-H)%M+M)%M)*pw[t]%M;
       if(r%2!==1)throw Error("residue");
       for(let a=(r-1)/2;a<N;a+=2**E)mask[a]=1;
       continue;
     }
     let z=(3*H+2**E)*32+t+1;
     ev.set(z,(ev.get(z)??0)+mult);
   }
 }
 for(let j=0;j<10;j++)for(let[H,t]of banks[j]){
   let z=3*H+2**E,p=ext[j].get(z);
   if(p===undefined||t+1>p)ext[j].set(z,t+1);
 }
}
function pow(a,b,m){let z=1;while(b){if(b%2)z=z*a%m;a=a*a%m;b=Math.floor(b/2)}return z}
let rows=[];
for(let b of Bs){
 let tt=tasks.filter(t=>t.b===b),mul=tt.map(t=>pow(3,t.J,Q)),hist=Array(8).fill(0);
 for(let k=0;k<N;k++){
   let q=2*k+1,code=0;
   for(let i=0;i<3;i++){let P=q*mul[i]%Q;if(tt[i].mask[(P-1)/2])code|=1<<i}
   hist[code]++;
 }
 rows.push(hist);
}
const expected=[
 [41175,19035,27682,38791,23303,15785,25654,70719],
 [18245,36967,49455,19663,7539,39073,42575,48627],
 [39724,10695,28941,43471,24251,28104,24898,62060],
 [11797,26973,53956,29707,18951,45238,33110,42412],
 [19699,29965,46429,26155,7795,45557,43891,42653],
 [12979,29468,53545,26256,16532,44037,34758,44569],
 [16687,30733,49515,25313,13149,42447,38463,45837]];
if(JSON.stringify(rows)!==JSON.stringify(expected))throw Error("joint replay");
console.log(rows);
```

The arithmetic is exact: all modular products are below 2^38 and numerator keys below2^53. The recurrence marks actual dyadic classes directly; it does not need to regard the first-contact prefix counts as probabilities or assume no collisions. Each extension carrier retains earlier survivors because their final exponent may be larger.

## Scope

These finite shared-label masks attack the *next forward exits* of the marked physical corridors. They do not bound the remaining prefix classes of q at greater depth, do not establish that every marked start descends, and do not establish that the physical component minimum must lie in one of these corridor families. No unrestricted Collatz claim is made.
