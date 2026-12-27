# S287 transfer 499: sharp joint additive saturation of correlated 2/13-adic tournament resets

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session287_padic_cores_20261112/reset/PROOF.md. Source session final c0d4d649d0308eee7ef57ce0e0cfbab2bbe24672. Proposed each-problem/chan-pak/joint-reset-additive-basis-s287.md. Research completed, publication pending (do not claim Git).

Let K be the paired image (Psi_2, Phi_13) of the SAME two-ended binary reset address, with q=104/471, Phi=A X+B Y+D XY, Psi=Phi/128; A=-34104960/367, B=3945600/367, D=-27648000/471² and X,Y the binary q-expansions. The archived individual additive basis orders are 2 and 3. Joint basis order is EXACTLY 11.

CRT identify Z/8 × Z/13 with Z/104, first coordinate mod8. States 0,1,2,3 correspond to 00,01,10,11. Root values R=[0,55,37,44]. At subsequent layer t≥1 the change in normalized next digits, with each prime's common factor (q/8)^t or (q/13)^t stripped, is the derivative alphabet determined only by the root state:
0: 0,55,37,92
1: 0,55,93,44
2: 0,7,37,44
3: 0,7,93,100
Each row is indexed by next-bit state 00,01,10,11; derived directly using reduction of A,B,D at 13 and A/128,B/128,D/128 at 8. Cross perturbation of two simultaneous new bits vanishes at the next digit (q^(2t)), and older prefix dependence reduces to root bits at both primes. Unit factors are common to ALL summands and are a single CRT unit.

For k summands enumerate compositions c=(c0,c1,c2,c3) of k, not ordered words; the root residue is c·R mod104 and persistent derivative support is c0D0+...+c3D3. The exact counts of distinct root residues for k=1,...,11 are 4,10,20,34,51,68,83,94,100,103,104, respectively. At k=10 91 is missing, hence no k<11 works (zero address available as padding). The counts of root residues having at least one composition with FULL derivative support are 0,0,0,0,0,14,61,88,99,103,104. Thus every target root at k=11 has a fixed multiplicity state whose derivative support is all Z/104. For each subsequent layer subtract the known carry and divide by the common CRT unit; select a new bit-pair for each of the 11 named addresses by sumset backtracking. Infinite induction and compactness give all Z_2 × Z_13, with exactly 11 necessary. At finite depth r, the archive formulas realize both joint normalized residue sums on 11 actual length-2r addresses (each physical F tournament size 10r+13), with precisions 8^r and 13^r. These are sums of separately normalized observables on actual tournaments, not one Hamiltonian count, and no Archimedean height or Chan–Pak result follows.

Replay (JS; exact integral residues, after rational reductions):
const R=[0,55,37,44], D=[[0,55,37,92],[0,55,93,44],[0,7,37,44],[0,7,93,100]];
const conv=(a,b)=>[...new Set(a.flatMap(x=>b.map(y=>(x+y)%104)))];
let states=[[0,[],[0]]];
for(let k=1;k<=11;k++){
 let next=[];
 for(let [r,c,s] of states)for(let i=c.length?c.at(-1):0;i<4;i++)
  next.push([(r+R[i])%104,[...c,i],conv(s,D[i])]);
 states=next;
 const root=new Set(states.map(x=>x[0])), good=new Set(states.filter(x=>x[2].length===104).map(x=>x[0]));
 console.log(k,root.size,good.size,[...Array(104).keys()].filter(x=>!root.has(x)));
}
Independent direct modular rational arithmetic verified the 4 root and 16 derivative entries. Certificate for each root 0 through 103, represented by an ordered four-digit multiplicity string (digits 0–9; all sums 11):
5510 7301 6131 2432 4223 6014 3710 8030 4331 6122 2423 4214 7400 6230 8021 4322 6113 2414 5600 4430 6221 8012 4313 6104 3800 8120 4421 6212 8003 4304 3134 6320 8111 4412 6203 5033 1334 4520 6311 8102 4403 3233 5024 8210 7040 6302 5132 1433 3224 6410 8201 7031 3332 5123 1424 4610 6401 5231 7022 3323 5114 8300 7130 3431 5222 7013 3314 6500 5330 7121 3422 5213 7004 4700 3530 5321 7112 3413 5204 4034 7220 9011 5312 7103 3404 2234 5420 7211 9002 5303 4133 0434 3620 5411 7202 6032 2333 4124 7310 9101 5402 4232 6023 2324
There are 346 successful compositions at k11, of 364 total. 10-root missing CRT 91 gives pair (3 mod8,0 mod13).
Three archive lenses: finite-confinement elliptic shell 397 (finite classification precedes reduction); Rule30 D+B adaptive precision tariff (known prefix carries); C15 odd-symmetry mixed prime census 32 vs31 (nonindependence). Sources in Session287 CONNECTIONS; all fetched at pinned archive. Peer Littlewood exact scalar-fiber CRT census c2b3e4b9ab5e392af33fba01819a403a56cd7d94 separates actual multiplication from additive normalized samples.
