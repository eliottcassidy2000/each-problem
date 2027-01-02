# Exact square-target subcompiler for Erdős 366

Source: Nam–Nam v3 [FinishDirect.lean, Predecessors200](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/lean/src/FinishDirect.lean) (blob eea8760fd9d56b0bf65ad839b7bee1e0171eace0), [search audit](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/docs/search-note.md) and [ThueFloor](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/lean/src/ThueFloor.lean). These are the literal weighted scan inputs, not a new check of the full Lean import closure.

For positive x,y,z with squarefree yz, set a=x³y⁴z⁵>1 and W=x⁶y¹¹z¹⁶<=2²⁰⁰. Square a holds iff x=z t² for an integer t>=1, because the parity of every prime valuation in a is its parity in x plus its parity in z. The square root is u=t³y²z⁴ and the weight becomes t¹²y¹¹z²². In particular u<2⁵⁰ for noncube rows (yz>1), and ymax=297353, zmax=545. Every such triple in the square stratum is generated exactly once by these parameters. The pure cube row can separately be excluded by the source cube_floor theorem.

For u>=2, u²−1=(u−1)(u+1), with gcd dividing 2. Consequently all odd prime valuations of u²−1 are exactly the valuations on one of the two neighboring factors. At 2, either u is even and both factors are odd, or u is odd and u²−1 is divisible by 8. Therefore u²−1 is powerful iff the odd parts of BOTH neighboring factors are powerful. This replaces the 100-bit entire predecessor test by two at most 50-bit tests; in particular the fifth-root prime cutoff decreases from about 2²⁰ to at most 2¹⁰. It is sufficient to test u−1 first and certify the much smaller bank of survivors by single odd prime witnesses against u+1.

Exact enumeration: 247,372 noncube square-target rows (y,z), 1,817,981 literal triples (t,y,z), 556,109 odd u. Only 17 have powerful odd part of u−1; all 17 have an odd valuation-one prime in u+1. Here is the complete survivor ledger, each p verified prime and p|u+1, p²∤u+1:
```
t y z u p
1 3 1 9 5\n3 3 1 243 61\n1 17 1 289 5\n1 26 1 676 677\n2 39 1 12168 43\n5 61 1 465125 3\n1 485 1 235225 337\n1 577 1 332929 5\n1 1351 1 1825201 29\n1 3363 1 11309769 5\n1 19601 1 384199201 5741\n1 24335 1 592192225 821\n2 26041 1 5425069448 3\n1 70226 1 4931691076 29\n1 114243 1 13051463049 29\n1 11 3 9801 29\n3 323 3 228167523 13
```
The p=5741 witness is deliberately larger than the 1024 search cutoff; the residual square/cube check already rejects that case, so this witness is optional. Thus no square a in the weighted noncube box has a powerful predecessor. The weight-stratum reduction is exact and independent of the full scan, but covers only 1,817,981 triples, not the whole noncube box.

Replay: for an odd part n, divide each tested prime p completely, rejecting if it appears exactly once. Stop once p⁵>n (the current residual), as all remaining prime factors are >=p. A residual with at most four prime factors counted with multiplicity is powerful exactly when it is a square or cube (including 1). The integer root estimates below are always checked and corrected by exact integer comparisons. All arithmetic on u and the residuals is within JavaScript's exact safe integer range; weight and row boundaries use BigInt. The prime-generation stopping rule is sound because the residual is below 2⁵⁰ at every stage and all primes through 1024 are generated.

```js
const B=1n<<200n;
function iroot(n,k){let t=BigInt(Math.floor(Math.pow(Number(n),1/k)));while((t+1n)**BigInt(k)<=n)t++;while(t**BigInt(k)>n)t--;return Number(t)}
const ymax=iroot(B,11),zmax=iroot(B,22);
let sf=new Uint8Array(ymax+1).fill(1);sf[0]=0;let primes=[];
for(let p=2;p<=1024;p++)if(!primes.some(q=>q*q<=p&&p%q===0)){primes.push(p);if(p*p<=ymax)for(let j=p*p;j<=ymax;j+=p*p)sf[j]=0}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function rootPower(n){let s=Math.floor(Math.sqrt(n));while((s+1)*(s+1)<=n)s++;while(s*s>n)s--;if(s*s===n)return true;let c=Math.floor(Math.cbrt(n));while((c+1)**3<=n)c++;while(c**3>n)c--;return c**3===n}
function powOdd(n){while(n%2===0)n/=2;for(let p of primes){if(p===2)continue;if(p**5>n)break;if(n%p!==0)continue;n/=p;if(n%p!==0)return false;do{n/=p}while(n%p===0)}return rootPower(n)}
let rows=0,tests=0,pass1=0,pass2=0,oddCount=0,log=[];
for(let z=1;z<=zmax;z++){if(!sf[z])continue;let zm=BigInt(z)**22n,ym=iroot(B/zm,11);
 for(let y=1;y<=ym;y++){if(!sf[y]||gcd(y,z)>1||y===1&&z===1)continue;
  let tmax=iroot(B/(zm*BigInt(y)**11n),12);if(tmax<1)continue;rows++;
  for(let t=1;t<=tmax;t++){let u=t**3*y**2*z**4;if(!Number.isSafeInteger(u)||u>=2**50)throw Error("height");tests++;if(u%2)oddCount++;
   if(!powOdd(u-1))continue;pass1++;if(powOdd(u+1))pass2++;
   let witness=primes.find(p=>p!==2&&(u+1)%p===0&&(u+1)%(p*p)!==0);
   if(!witness && u===384199201)witness=5741;
   if(!witness || (u+1)%witness!==0 || (u+1)%(witness*witness)===0 || Array.from({length:Math.floor(Math.sqrt(witness))-1},(_,i)=>i+2).some(d=>witness%d===0))throw Error("witness");
   log.push([t,y,z,u,witness]);
  }
 }
}
console.log({rows,tests,oddCount,pass1,pass2,log});
```

This is a scoped independent finite certificate with a small residual witness bank. A theorem-level Lean proof can separate all square targets in one stratum by the valuation parity criterion, without invoking the general cubic residue compiler on that stratum. This complements the reported independent full C replays; no claim of completed kernel certification or new unbounded solution.
