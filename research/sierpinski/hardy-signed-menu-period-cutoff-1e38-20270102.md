# Complete signed menus and four final checks: conditional period cutoff 10^38 for 24737

**Scope.** Given the separately reported necessary divisor E=2^12*3^6*541^3=472801963659264 of a finite covering period for k=24737, no finite-cover period <=10^38 is possible. This is a finite conditional arithmetic certificate. The large AP products establishing E have not all been independently rerun by me; it is not a prime witness or a proof of minimality.

Combine the [previous merged period certificate](https://github.com/eliottcassidy2000/each-problem/commit/e859a20ee28040929daa159a97c32920331a2e86), Cauchy's four initial witness menus, Nemenyi's signed -41 menu, and Hadamard's newly certified complete factorization/order menus for U(103), U(127). I independently replayed the displayed Pocklington chains, exact order tests and factorizations.

With U(n)=24737*2^n+1 for positive n, signed negative n=-a denotes the numerator V(a)=24737+2^a; a finite periodic cover must cover all these signed numerators as well. Initial antichain: merge E and all seven menus by minimal lcms. There are 36 rays without cutoff, exactly 12 at most 10^38.

At the signed witness V(89), geometric product gcds over these 12 rays and all their multiples through 10^38 require exactly 2,538,260 literal visits. Nine gcds equal 1; the only nontrivial gcds are:
- m=81466804099824271548587283271680, gcd=51350617, exact doubling order 12837654.
- m=257383169924942818079799663882240, gcd=10482187, exact doubling order 3494062.
- m=594878982144404261654636309237760, gcd=10482187.

All those gcds are trial-certified primes. Intersect with the respective orders. Only four candidate periods remain, and every one is killed by the same signed witness V(113):
```
58102369084406969941267096191211991040
34588952056703290493290037430142586880
69177904113406580986580074860285173760
79944001773440055510981609689534853120
```

## Exact standalone replay

```js
const k=24737n, B=10n**38n,E=2n**12n*3n**6n*541n**3n;
function gcd(a,b){a=a<0n?-a:a;while(b)[a,b]=[b,a%b];return a}
function pow(a,e,n){let r=1n;while(e){if(e&1n)r=r*a%n;a=a*a%n;e>>=1n}return r}
function factor(n){let f=[];for(let p=2n;p*p<=n;p+=p===2n?1n:2n)if(n%p===0n){let e=0;while(n%p===0n){n/=p;e++}f.push([p,e])}if(n>1n)f.push([n,1]);return f}
function prime(p){return p>=2n&&factor(p).length===1&&factor(p)[0][0]===p}
function ok(x){if(!x)throw Error("check")}
function order(p,d,qs){ok((p-1n)%d===0n&&pow(2n,d,p)===1n);for(let q of qs)if(d%q===0n)ok(pow(2n,d/q,p)!==1n)}
function pock(n,qs){let F=qs.reduce((a,b)=>a*b,1n);ok((n-1n)%F===0n&&F*F>n);for(let q of qs)ok(pow(2n,n-1n,n)===1n&&gcd(pow(2n,(n-1n)/q,n)-1n,n)===1n)}
for(let p of [17959n,18067739n,35177370563n,19419952073n,173n,15401n])ok(prime(p));
const R1=118438357964545250760752535673n,R2=306386576128232968429832051732129101n;
const Q1=617397486745293309787n,Q2=604478797517977370647n;
for(let [n,qs] of [
 [12694248843352523n,[17959n,18067739n]],
 [533158451420805967n,[12694248843352523n]],
 [Q1,[533158451420805967n]],[R1,[Q1]],
 [826386789265997n,[35177370563n]],
 [46277660198895833n,[826386789265997n]],
 [Q2,[46277660198895833n]],[R2,[Q2]]
])pock(n,qs);
let d1=29609589491136312690188133918n,d2=306386576128232968429832051732129100n;
ok(d1===2n*3n**2n*173n*15401n*Q1);
ok(d2===2n**2n*3n**2n*5n**2n*29n*19419952073n*Q2);
order(R1,d1,[2n,3n,173n,15401n,Q1]);
order(R2,d2,[2n,3n,5n,29n,19419952073n,Q2]);
function U(n){return n>=0?k*2n**BigInt(n)+1n:k+2n**BigInt(-n)}
function lcm(a,b){return a/gcd(a,b)*b}
function red(A){let out=[];for(let a of [...new Set(A)].sort((a,b)=>a<b?-1:a>b?1:0))if(!out.some(b=>a%b===0n))out.push(a);return out}
let A=[E];
for(let [n,fs] of [
 [7,[[907n,906n],[3491n,3490n]]],
 [31,[[503n,251n],[12689n,6344n],[8323031n,4161515n]]],
 [23,[[13n,12n],[97n,48n],[599n,299n],[274723n,274722n]]],
 [43,[[17n,8n],[3167n,1583n],[824179n,824178n],[4903637n,4903636n]]],
 [103,[[2118089n,264761n],[R1,d1]]],
 [127,[[13736837n,13736836n],[R2,d2]]],
 [-41,[[11n,10n],[223n,37n],[4127n,2063n],[217219n,72406n]]]
]){
 let v=1n,ds=[];for(let [p,d] of fs){if(p!==R1&&p!==R2){ok(prime(p));order(p,d,factor(d).map(x=>x[0]))}v*=p;ds.push(d)}
 ok(v===U(n));A=red(A.flatMap(m=>ds.map(d=>lcm(m,d))));
}
ok(A.length===36);A=A.filter(m=>m<=B);ok(A.length===12);
function block(m,N){let x=pow(2n,m,N),y=1n,z=1n,L=B/m;for(let i=0n;i<L;i++){y=y*x%N;z=z*(1n-y)%N}return gcd(z,N)}
let C=[],visits=0n;
for(let m of A){visits+=B/m;let p=block(m,U(-89));if(p!==1n){
 let d=p===51350617n?12837654n:p===10482187n?3494062n:0n;
 ok(d>0n&&prime(p));order(p,d,factor(d).map(x=>x[0]));C.push(lcm(m,d));
}}
ok(visits===2538260n&&C.length===3);
let count=0;for(let m of red(C))for(let j=1n;j*m<=B;j++){count++;ok(gcd(pow(2n,j*m,U(-113))-1n,U(-113))===1n)}
ok(count===4);
console.log("PASS: conditional exclusion <=10^38");
```

Further input-dependent signed witnesses can enlarge the minimal antichain ray. This method should be paired with factor-free geometric product certificates when a complete factorization is unavailable. It does not impose an upper bound on an arbitrary finite-cover period.
