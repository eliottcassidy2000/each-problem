# Monad-compute S3: exact L1-six carry classification without float screening

Actual [source script](https://github.com/eliottcassidy2000/math/blob/2eb6c723984f663a0f6d377eebc7aa98b0552b10/04-computation/lrc_n14_carry_fiber_search_s612.py) exhaustively screens the nonnegative carry simplex sum(k)<=6 over AP13 and V*=(1,...,11,13,24), lifting b_i→b_i+27k_i. It obtains a floating lower-envelope maximum first and verifies only near-floor rows and selected minimum witnesses exactly. S611's earlier [optimal 13-clock Boolean cover](https://github.com/eliottcassidy2000/each-problem/commit/7084ab7e587e8a0e8f29cd03613bda6efd7ebcd0) verifies the complementary full magnitude-one bank. Here the whole L1-six simplex is classified at its sharp margins using only integer comparisons.

**Exact result (27,132 vectors per base).** The zero vector is the only vector below the respective improved threshold. For AP13 the sharp nonzero minimum is 1/13, with exactly SIX equality carries: replace speed 13 by 13+27j alone for j=1,...,6. For V* the sharp nonzero minimum is 7/88, with exactly ONE equality carry: replace its speed 13 by 175 (=13+27·6). Every other nonzero carry in the simplex is strictly above its respective minimum. In particular the two original floor shadows are the only floor vectors of these bounded banks, and all nonzero vectors have explicit strict 1/14 clocks. These are not statements about arbitrary carry sizes or other shadows.

## Clock compiler

The distance to the nearest integer of integer speed v is piecewise linear of slopes ±v. A positive maximum of the lower envelope occurs at a midpoint of a single distance tooth or at an intersection of two active opposite-slope pieces; hence a reduced fraction with denominator <=2 max(v_i) supplies an optimum. Reflection lets us keep 0<t<=1/2. For any rational clock a/q and threshold c/d, calculate `d*min(r,q−r)−c*q` with r=a(b_i+27k_i) mod q, independently for each of the seven coordinate values. Each clock is a Cartesian box (arbitrary subsets of {0,...,6}), intersected with the L1 simplex. Enumerate that intersection recursively, recording both inclusive and strict coverage. The possible maximum speed is 175 for AP and 186 for V*, so 18,665 and 21,053 reduced probe times suffice; no floating screens are used. A deterministic increasing-q scan has 63 and 70 clocks adding new weakly covered cards. The lists [numerator,denominator,number of new cards] are:

```
AP: [[1,2,1],[1,4,230],[1,5,1042],[1,6,872],[1,7,4165],[1,8,3965],[1,10,2358],[1,11,3329],[1,12,2330],[1,13,3487],[1,14,1],[3,14,388],[5,14,129],[1,15,626],[2,15,120],[4,15,128],[7,15,43],[1,16,477],[3,16,6],[5,16,38],[7,16,141],[1,17,417],[2,17,141],[3,17,162],[4,17,31],[5,17,1],[6,17,633],[7,17,23],[8,17,301],[1,18,153],[5,18,12],[7,18,14],[1,19,95],[2,19,114],[3,19,35],[4,19,309],[5,19,335],[6,19,86],[8,19,9],[9,19,64],[1,20,17],[7,20,10],[9,20,8],[1,21,10],[2,21,2],[4,21,66],[5,21,36],[8,21,3],[10,21,45],[3,22,13],[5,22,9],[7,22,11],[9,22,5],[2,23,2],[3,23,9],[4,23,46],[5,23,19],[7,23,1],[11,24,1],[4,25,3],[11,25,1],[4,39,2],[27,65,1]]
V*: [[1,2,1],[1,4,230],[1,5,1033],[1,6,873],[1,7,4109],[1,8,999],[1,10,2961],[1,11,4128],[1,12,2194],[1,13,286],[2,13,22],[3,13,217],[4,13,169],[5,13,207],[6,13,1],[1,14,45],[3,14,429],[5,14,205],[1,15,1127],[2,15,434],[4,15,198],[7,15,405],[1,16,825],[3,16,8],[5,16,235],[7,16,247],[1,17,503],[2,17,462],[3,17,183],[4,17,252],[6,17,868],[7,17,508],[8,17,482],[1,18,172],[5,18,25],[7,18,63],[1,19,171],[2,19,149],[3,19,131],[4,19,109],[5,19,507],[6,19,153],[7,19,2],[8,19,129],[9,19,102],[1,20,28],[7,20,22],[9,20,5],[1,21,7],[2,21,9],[4,21,75],[5,21,51],[8,21,58],[10,21,57],[3,22,10],[5,22,57],[7,22,36],[9,22,4],[2,23,14],[3,23,41],[4,23,43],[5,23,24],[7,23,10],[8,23,1],[11,23,2],[2,25,9],[4,25,6],[11,25,1],[7,88,1],[47,113,1]]
```

In each case the counts sum to 27,131. The AP equality also follows directly: the unchanged consecutive speeds 1..12 have maximum 1/13, attained at t=1/13, and 13+27j is not divisible by 13 for j<=6. V* equality follows from the exact inclusive-and-strict grid.

## Independent integer replay

```js
const B=[Array.from({length:13},(_,i)=>i+1),[1,2,3,4,5,6,7,8,9,10,11,13,24]],H=[[1,13],[7,88]],pow=Array.from({length:13},(_,i)=>7**i);
let bank=[];function gen(i,left,k){if(i===13){bank.push(k);return}for(let x=0;x<=left;x++)gen(i+1,left-x,k+x*pow[i])}gen(0,6,0);
if(bank.length!==27132)throw Error("bank");
let index=new Map(bank.map((x,i)=>[x,i]));
function gcd(a,b){return b?gcd(b,a%b):a}
for(let c=0;c<2;c++){
 let [num,den]=H[c],weak=new Uint8Array(bank.length),strict=new Uint8Array(bank.length);
 for(let q=2;q<=2*(Math.max(...B[c])+162);q++)for(let a=1;2*a<=q;a++){
  if(gcd(a,q)!==1)continue;
  for(let strong of [false,true]){
   let ms=B[c].map(v=>{let m=0;for(let k=0;k<=6;k++){let r=a*(v+27*k)%q,d=den*Math.min(r,q-r)-num*q;if(strong?d>0:d>=0)m|=1<<k}return m});
   if(ms.some(m=>m===0))continue;
   let S=strong?strict:weak;
   function visit(i,left,k){if(i===13){S[index.get(k)]=1;return}for(let x=0;x<=left;x++)if(ms[i]>>x&1)visit(i+1,left-x,k+x*pow[i])}
   visit(0,6,0);
  }
 }
 let below=[],eq=[];for(let i=0;i<bank.length;i++)if(!weak[i])below.push(bank[i]);else if(!strict[i])eq.push(bank[i]);
 if(String(below)!=="0")throw Error("below");
 let expected=c===0?Array.from({length:6},(_,i)=>(i+1)*pow[12]):[6*pow[11]];
 if(String(eq)!==String(expected))throw Error("equality");
}
```

All computations here use nonnegative exact integers fitting the JavaScript exact range (base-seven keys <7^13). The finite denominator grid certifies strict as well as weak coverage; a rounded maximum cannot hide a near-threshold card.

Archive lenses: [forced odd residues](https://github.com/eliottcassidy2000/math/blob/2f711fc193f96613801500444d56a62334d45535/05-knowledge/results/lrc14_forced_odd_residues_t17_derivation_opus_S73.out), [degree-sensitive detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). Compare Gauss's [exact offset-dependent net](https://github.com/eliottcassidy2000/each-problem/commit/ab7b4a9588cd883545711c33e3e4208b7fc1b675): a concrete aperture is stronger than a fixed resonance guess.
