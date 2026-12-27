# A q=45 fixed morphic tape survives the repeated-factor gate at every depth

The [finite census through q=44](https://github.com/eliottcassidy2000/each-problem/commit/d457816101b476390015628ce79461be73e89972) uses the necessary gate ell <= lambda*j for equal factors of length ell at earlier i<j in a hypothetical nonrepeating positive Collatz parity tape, with lambda=p log2(3)-1 and p its odd frequency. Here is a rigorous limit of that method: the first surviving length-45 morphism actually passes the gate at all depths, not just sigma^2.

sigma(0)=011001011111011101101111111111101111111111110
sigma(1)=101111111111110111111111111111111111111111111

b=36,d=2,p=18/19, lambda≈0.5015434217. Both images begin and end in their own symbol. Their 90-letter windows synchronize: among all 8 three-image concatenations, the 45 possible starting offsets of length-90 windows give 356 distinct windows; whenever two are equal their offsets modulo 45 agree. Thus any two equal factors of length >=90 have starting positions congruent mod45 in the fixed tape.

Proof of infinite gate: suppose a violating repeat exists, choose one with minimal later start j. If ell<2q, then j<2q/lambda and j+ell<2q/lambda+2q<270<q^2, so it is visible in sigma^2(0), where the exact rational lower gate passes. Otherwise ell>=2q so synchronizing forces i≡j modq. Since image endpoints distinguish the symbols, the first blocks must have equal source symbols (a differing pair would disagree at the common last position before q letters elapsed). Every fully traversed block agrees, and a partially covered final block also agrees because its first bit is read. Therefore enlarge the equal factor to whole matching image blocks and desubstitute. This gives a repeat of length ell' >= ell/q at later source start floor(j/q), strictly smaller than j, with ell'>lambda floor(j/q). Contradiction. Thus the gate cannot rule out this tape at any depth.

Exact replay (using a lower rational enclosure of log2(3), so passing is stronger than needed):
```js
const w="011001011111011101101111111111101111111111110";
const v="101111111111110111111111111111111111111111111";
const q=w.length;
```
Use the exact fact 2^19812<3^12500, i.e. 1.58496<log2(3); integer powers are small enough for ordinary bigint. Then:
```js
const num=19812n*36n-12500n*38n,den=12500n*38n;
if(!(2n**19812n < 3n**12500n))throw Error("bad enclosure");
const word=w.split("").map(c=>c==="0"?w:v).join("");
for(let j=1;j<word.length;j++){
 let l=Number(num*BigInt(j)/den)+1;
 if(j+l>word.length)break;
 if(word.indexOf(word.slice(j,j+l))<j)throw Error("forbidden repeat");
}
const f=new Map();
for(let m=0;m<8;m++){
 let z=[0,1,2].map(i=>(m>>i)&1?v:w).join("");
 for(let r=0;r<q;r++){
  let s=z.slice(r,r+2*q);
  if(f.has(s)&&f.get(s)!==r)throw Error("unsynchronized");
  f.set(s,r);
 }
}
console.log(f.size); // 356
```
The tape is a formal symbolic counterexample to sufficiency of the repeat gate. It is not shown to be the parity of any positive integer. Higher-depth factor enumeration alone cannot exclude this presentation. Next test must use actual arithmetic, a different observer, or a stronger necessary condition. The exact marked-prefix mechanism is separate from the positive Collatz conjecture.
