# Period-free windows for marked k-nacci character mixing

Extension of [transfer 790](https://github.com/eliottcassidy2000/each-problem/commit/ec691627741ff745c8348fcd478302a70cc072dd), answering its growing-primorial follow-up. No full recurrence period is necessary.

Let weights w_0,... be 1,2,...,2^(k-1) followed by the k-term sum recurrence, k>=2. For any nontrivial character (u,v) of Z/M × Z/q, every consecutive k+1 weights contain a j with u w_j/M+v/q nonzero modulo 1. Otherwise a_j=u w_j/M modulo 1 equals -v/q at k+1 consecutive sites. The recurrence implies (k-1)v/q=0 modulo 1. Therefore this constant state is itself a fixed point of the recurrence. Its companion map is invertible over R/Z, so pulling back to the initial state yields u/M=2u/M, hence u=0 and then v=0, contradiction.

Take B free blocks of k+3 consecutive digits, separated by at least k-1 fixed exterior digits; in particular equally spaced blocks with stride 2k+2 suffice. (A run of k ones cannot meet two blocks with this separation.) Conditional on all exterior digits, completions factor. The all-zero word and the k+1 singletons at internal sites are all legal, whatever the exterior. By the preceding lemma at least one singleton has a nontrivial character phase. There are at most 2^(k+3) legal block words. Therefore with m=lcm(M,q),
 |character average|² <= [1-16/(2^(2k+6)m²)]^B
and chi-square distance to uniform <= (Mq-1) times this same power. This follows by the ordered-pair cosine calculation of transfer 790 and 1-cos(2pi/m)>=8/m².

For k=2 the five-cell windows can even be adjacent if their exterior bits were constrained to be zero, but the unconditional factorization needs the one fixed intervening site. In ordinary unpinned uniform tapes B=floor((n+k-1)/(2k+2)) windows fit. For fixed k and q, moduli M with M² log M=o(n) give uniform joint residues in total variation. In particular if M is a primorial of size n^(1/2-epsilon) or smaller, this explicit bound tends to zero. No assertion that surviving integers are prime; no infinite prime pattern conclusion.

The key is an invertible *local* recurrence contrast, not the full state-return clock. This is the same distinction between physical short CRT guards and long orbit periods as in [Shannon's progression counter](https://github.com/eliottcassidy2000/each-problem/commit/b5f423c096f0620a99a43689241fdb155bd5f907).
