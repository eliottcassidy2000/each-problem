# Five lifts: unique sharp floor 1/12 and a gap to all other banks

Remove five distinct entries of [1,12] and positively lift each in its own residue modulo 13. Every bank except one has clearance strictly greater than 2/23. The unique exception is 1→14, 3→16, 5→18, 7→20, 9→22. It consists of the doubles of 1,...,11 plus the literal 11, and its maximum clearance is exactly 1/12, attained at t=1/24. The upper bound follows from the 12 phases 0,2t,...,22t: some cyclic gap is ≤1/12, and its difference uses an even speed in this bank (coincident phases give zero). This is an all-height restricted-family theorem.

At h=2/23 the geometry from the [four-lift proof](https://github.com/eliottcassidy2000/each-problem/commit/20303dba7ca3cabc85d36d2e8bd74393033f235e) bounds components of one, two, three and four remaining closed bad combs by 2h/u, 4h/u, 8h/u and 18h/u. For five remaining speeds use [the discrepancy argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798717630449919): the measure occupied by one bad comb in an interval of length L is at most 2hL+2h(1−2h)/v. Its centered periodic primitive has range 2h(1−2h)/v, as is seen from its two slopes 1−2h and −2h. If five such combs with smallest speed u cover a corridor, subadditivity gives u≤10h(1−2h)/((1−10h)L). At h=2/23 the coefficient before division by L is 380/69<127/23. Thus the five successive cap numerators in units 1/23 are 127,36,16,8,4. Sorting pending speeds and retaining residues makes each test exhaustive. Reflection permits [0,1/2].

The exact check visits 792 cores, 42,310 first clips, 1,087,566 second clips, 184,549 third clips, 15,837 fourth clips and 545 final rows. No intermediate loses all positive corridors. All final banks except the one displayed above have a positive interval. The exception has no closed point at 2/23; its exact maximum follows without a period sweep from the even-AP bound.

```js
function cmp(a,b){const d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0}
function clip(I,v,closed=false){let out=[];v=BigInt(v);for(const [a,b] of I){let j=a[0]*v/a[1],hi=b[0]*v/b[1];for(;j<=hi;j++){const x=[23n*j+2n,23n*v], y=[23n*j+21n,23n*v];const l=cmp(a,x)>=0?a:x,r=cmp(b,y)<=0?b:y,c=cmp(l,r);if(c<0||(c===0&&closed))out.push([l,r]);}}return out;}
const interval=(v,closed=false)=>v.reduce((I,w)=>clip(I,w,closed),[[[0n,1n],[1n,2n]]]);
function cap(I,a){let z=[0n,1n];for(const [l,r] of I){let w=[r[0]*l[1]-l[0]*r[1],r[1]*l[1]];if(cmp(w,z)>0)z=w;}if(!z[0])throw Error("no positive window");return Number(BigInt(a)*z[1]/(23n*z[0]));}

let counts=[0,0,0,0,0,0],caps=[0,0,0,0,0],eq=[],fail=[];
const all=Array.from({length:12},(_,i)=>i+1),factors=[127,36,16,8,4];
function rec(C,H,I,B){let t=5-H.length;counts[t]++;if(!H.length){if(!I.length){if(interval([...C,...B],true).length)eq.push([...C,...B]);else fail.push([...C,...B]);}return;}
const A=cap(I,factors[t]);caps[t]=Math.max(caps[t],A);
for(const h of H)for(let u=h+13;u<=A;u+=13)if(!B.length||u>B.at(-1))rec(C,H.filter(j=>j!==h),clip(I,u),[...B,u]);
}
for(let a=1;a<=8;a++)for(let b=a+1;b<=9;b++)for(let c=b+1;c<=10;c++)for(let d=c+1;d<=11;d++)for(let e=d+1;e<=12;e++){
const H=[a,b,c,d,e],C=all.filter(v=>!H.includes(v));rec(C,H,interval(C),[]);
}
const got={counts,caps,eq,fail};
const wanted={counts:[792,42310,1087566,184549,15837,545],caps:[338,638,535,256,120],eq:[],fail:[[2,4,6,8,10,11,12,14,16,18,20,22]]};
if(JSON.stringify(got)!==JSON.stringify(wanted))throw Error(JSON.stringify(got));
console.log(got);
```
