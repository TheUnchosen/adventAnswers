let input = `99
3
1
11
48
113
131
43
82
19
4
153
105
52
56
109
27
119
147
31
34
13
129
17
61
10
29
24
12
104
152
103
80
116
79
73
21
133
44
18
74
112
136
30
146
100
39
130
91
124
70
115
81
28
151
2
122
87
143
62
7
126
95
75
20
123
63
125
53
45
141
14
67
69
60
114
57
142
150
42
78
132
66
88
140
139
106
38
85
37
51
94
98
86
68`

let lines = input.split("\n");
let countDiffs = {
  1: 0,
  2: 0,
  3: 0,
};
let outlet = 0;
let adapters = new Set();
let max = 0;

for (const line of lines) {
  adapters.add(Number(line));
  if (Number(line > max)) {
    max = Number(line);
  }
}

adapters.add(max + 3);

let found = true;

while (found) {
  found = false;
  for (const i in countDiffs) {
    if (adapters.has(outlet + Number(i))) {
      outlet += Number(i);
      countDiffs[i]++;
      found = true;
      break;
    }
  }
}

for (const i in countDiffs) {
  console.log("Difference of "+ i+ ":", countDiffs[i]);
}

console.log(
  countDiffs[1] + "*" + countDiffs[3] + "=" + countDiffs[1] * countDiffs[3]
);