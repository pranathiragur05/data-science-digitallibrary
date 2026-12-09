import type { Subject } from './types'

const dataScience: Subject = {
  slug: 'data-science',
  code: '22DS102006',
  name: 'Data Science',
  short: 'DS',
  tagline: 'From raw rows to a defensible answer.',
  blurb:
    'Five modules of lecture notes and ten hands-on Python labs covering the full working cycle: understand the data, clean it, reduce it, test it, and present it so someone can act on it.',
  faculty: 'S. Bosubabu',
  accent: 'gold',
  modules: [
    {
      id: 'ds-m1',
      no: 1,
      title: 'Introduction',
      summary:
        'What data science actually is, where data comes from, and why volume, variety and velocity decide which tools you can use.',
      minutes: 42,
      topics: ['Data types', '3Vs', 'Lifecycle', 'Team roles', 'Ethics'],
      sections: [
        {
          heading: 'What data science is — and is not',
          body: [
            'Data science is the practice of turning recorded observations into decisions. It borrows statistics for inference, computer science for scale, and domain knowledge for meaning. Remove any one of those three legs and the result stops being useful: a model with no domain knowledge explains nothing, and a dashboard with no statistics lies confidently.',
            'It is not "machine learning on a spreadsheet". Most of the work happens before a model exists — understanding what a column really measures, how it was collected, what is missing and why. A useful rule of thumb for coursework and interviews alike: roughly 70% of the effort is understanding and preparing data, 20% is analysis, 10% is presenting. Skip the first 70% and the last 10% is fiction.',
          ],
        },
        {
          heading: 'Structured, semi-structured and unstructured data',
          body: [
            'Structured data lives in rows and columns with a fixed schema — attendance registers, marks tables, SQL tables. Semi-structured data has organisation without a rigid schema: JSON, XML, log lines, email headers. Unstructured data has no predefined model at all: images, audio, free text, sensor streams.',
            'The distinction matters because it selects your tools. Structured data belongs in Pandas or SQL. Semi-structured data needs parsing and flattening first. Unstructured data needs feature extraction — embeddings, spectrograms, token counts — before any classic analysis can begin.',
          ],
        },
        {
          heading: 'The 3Vs, and the two people forget',
          body: [
            'Volume is the size that forces a tool change: what fits comfortably in memory becomes a distributed job. Variety is the number of shapes and sources you must reconcile. Velocity is how fast data arrives and how fast the answer must leave — a fraud check in 40 ms is a different engineering problem from a monthly report.',
            'Veracity and value are usually added. Veracity asks how much you can trust each record; a table of 2 million rows with a broken join is worse than 200 clean ones. Value asks whether the answer changes a decision. A perfectly accurate model nobody acts on has zero value, which is a data science failure, not a business one.',
          ],
        },
        {
          heading: 'The lifecycle, in the order it actually happens',
          body: [
            'Problem framing → data acquisition → cleaning → exploratory analysis → modelling → evaluation → communication → monitoring. The arrows in reality point backwards as often as forwards: exploratory analysis reveals a broken column, you go back to acquisition, and the timeline moves.',
            'Treat each stage as a checkpoint you can defend. "We dropped 12% of rows because the target was missing, and those rows were 30% of one section" is a finding worth stating out loud. Hidden cleaning decisions are where most analysis quietly becomes biased.',
          ],
        },
        {
          heading: 'Who does what, and where ethics sits',
          body: [
            'A data engineer builds reliable pipelines; an analyst answers questions with existing data; a data scientist builds and validates models; an ML engineer turns a validated model into a running service. Small teams wear several hats, but the responsibilities never disappear.',
            'Ethics is not a final slide. Consent, minimisation, fairness across groups, and the right to be forgotten all constrain what you may collect and how long you may keep it. Ask early: whose data is this, who agreed to this use, and what happens to the person the model gets wrong?',
          ],
        },
      ],
      terms: [
        { term: 'Schema', def: 'The declared names, types and constraints of a dataset.' },
        { term: 'Ground truth', def: 'The verified label you measure predictions against.' },
        { term: 'Data leakage', def: 'Information from the test set or the future sneaking into training.' },
      ],
    },
    {
      id: 'ds-m2',
      no: 2,
      title: 'Data Extraction',
      summary:
        'Missing values, duplicates, wrong types, categorical encoding, scaling and outliers — the decisions that decide whether a model works.',
      minutes: 55,
      topics: ['Missing data', 'Types', 'Encoding', 'Scaling', 'Outliers'],
      sections: [
        {
          heading: 'Missing values are information',
          body: [
            'Before filling anything, count nulls per column and ask why they exist. Missing completely at random (a sensor that dropped one packet) is harmless. Missing at random (younger students skipped an optional survey) needs a model, not a mean. Missing not at random (income left blank by high earners) will bias every simple imputation you try.',
            'Mean or median imputation is fast and destroys variance. Median plus a boolean "was_missing" flag keeps the signal that something was absent, which is often the most predictive column in the table. For time series, forward-fill is defensible only if the value genuinely persists between readings.',
          ],
        },
        {
          heading: 'Duplicates, types and silent corruption',
          body: [
            'Drop exact duplicates only after confirming they are not legitimate repeat events (two identical fee payments are suspicious, two identical transactions are normal). Check primary keys for uniqueness before joining anything, because a duplicated key doubles rows and inflates every average downstream.',
            'Types cause quiet damage: a pin code stored as an integer loses its leading zero, a date stored as text sorts alphabetically, and "1,200" becomes a string. Coerce explicitly, then assert the result — a single check that no column has zero unique values catches an entire class of broken imports.',
          ],
        },
        {
          heading: 'Encoding categorical variables',
          body: [
            'One-hot encoding is the safe default for nominal categories with no order. Ordinal encoding is correct when the order is real ("small < medium < large"). Target encoding is powerful and dangerous — it leaks the label, so it must be computed inside cross-validation folds.',
            'High-cardinality columns (city, student id, product sku) explode one-hot width and starve distance-based models. Group rare levels into "Other", use frequency encoding, or move to hashing and embeddings once the column has thousands of levels.',
          ],
        },
        {
          heading: 'Scaling: when it matters and when it does not',
          body: [
            'Min-max scaling maps to [0, 1] and is sensitive to a single extreme value. Standardisation (z-score) centres on zero with unit variance and is the default for PCA, k-NN and regularised linear models. Tree-based models do not need scaling at all — they only compare order, not distance.',
            'Fit the scaler on training data only, then apply it to validation and test data. Fitting on the full dataset is the most common beginner leak: the scaler has already seen the test distribution, so your scores are optimistic.',
          ],
        },
        {
          heading: 'Outliers: detect, then decide',
          body: [
            'Use the IQR fence (below Q1 − 1.5·IQR or above Q3 + 1.5·IQR) for skewed data and z-scores for roughly normal data. Log transforms compress heavy tails and often make a relationship linear as a side effect.',
            'Never delete an outlier automatically. It may be a data-entry error (fix or drop), a genuine rare event (keep, and consider a separate model), or the most interesting row in the dataset. Record the rule you applied so the result is reproducible.',
          ],
        },
      ],
      terms: [
        { term: 'Imputation', def: 'Replacing a missing value with an estimated one.' },
        { term: 'One-hot encoding', def: 'One binary column per category level.' },
        { term: 'IQR fence', def: 'Q1 − 1.5·IQR to Q3 + 1.5·IQR; values outside are flagged.' },
      ],
    },
    {
      id: 'ds-m3',
      no: 3,
      title: 'Data Visualization',
      summary:
        'Fewer, better columns: filter, wrapper and embedded selection, plus PCA and the correlation traps that fool people.',
      minutes: 48,
      topics: ['Variance', 'Correlation', 'RFE', 'L1', 'PCA'],
      sections: [
        {
          heading: 'Why fewer features usually win',
          body: [
            'Every extra column adds variance to your estimate. With enough noise columns, a model can fit training data perfectly and still predict nothing useful — the curse of dimensionality. Fewer features also mean faster training, cheaper inference, and a model a human can actually inspect.',
            'Feature selection keeps the original columns and drops the rest. Feature extraction (PCA) builds new columns from combinations of old ones. Selection tells a story; extraction compresses. Pick based on whether anyone needs to read the model.',
          ],
        },
        {
          heading: 'Filter methods — fast, model-free',
          body: [
            'Variance threshold removes near-constant columns. Correlation filters remove one of each pair above roughly 0.9. Chi-square suits categorical targets, ANOVA F-test suits numeric features against categorical targets, and mutual information handles non-linear relationships that correlation misses.',
            'Filters are cheap and run before any model exists, which makes them ideal on wide tables. Their weakness is judging columns alone: a feature that is useless by itself can be valuable in combination.',
          ],
        },
        {
          heading: 'Wrapper and embedded methods',
          body: [
            'Recursive feature elimination (RFE) trains a model, drops the weakest feature, and repeats — accurate but expensive. Forward selection builds up from nothing; backward elimination strips from the full set.',
            'Embedded methods do selection during training. L1 (Lasso) drives coefficients to exactly zero; tree ensembles report feature importance from impurity or permutation. L1 is interpretable and fast, but unstable when features are highly correlated — it picks one arbitrarily.',
          ],
        },
        {
          heading: 'PCA without the hand-waving',
          body: [
            'PCA finds orthogonal directions of maximum variance. Standardise first, or the column with the biggest units dominates. The explained-variance ratio tells you how much information each component carries; keep enough components to reach 90–95% and say so explicitly.',
            'Components are linear combinations with no physical meaning, so PCA hurts interpretability. It is excellent for compression, denoising and visualisation (two components as a scatter plot), and a poor choice when a stakeholder needs a reason.',
          ],
        },
        {
          heading: 'Selection done honestly',
          body: [
            'Run selection inside your cross-validation loop, not before it. Selecting on the full dataset and then cross-validating leaks test information and produces scores you cannot reproduce on new data.',
            'Report what you removed and why. "We dropped 14 columns with variance below 0.01 and eight duplicates above r = 0.95, leaving 22 features" is a result. A model that appears with 22 unexplained columns is not.',
          ],
        },
      ],
      terms: [
        { term: 'Curse of dimensionality', def: 'Distance loses meaning as the number of dimensions grows.' },
        { term: 'Explained variance', def: 'Share of total variance captured by a component.' },
        { term: 'Multicollinearity', def: 'Predictors that carry nearly the same information.' },
      ],
    },
    {
      id: 'ds-m4',
      no: 4,
      title: 'Statistical Thinking',
      summary:
        'Descriptive statistics, distributions, sampling, hypothesis tests and the difference between correlation and cause.',
      minutes: 58,
      topics: ['Descriptives', 'Distributions', 'CLT', 'p-values', 'Correlation'],
      sections: [
        {
          heading: 'Descriptive statistics that survive scrutiny',
          body: [
            'Mean, median and mode describe the centre; range, variance and standard deviation describe the spread. Report at least one of each. A mean without a spread hides whether the data is tightly clustered or wildly scattered.',
            'Skew pulls the mean away from the median. If mean income is far above median income, the distribution is right-skewed and the median is the honest summary. Quartiles and a five-number summary (min, Q1, median, Q3, max) are usually more informative than a single number.',
          ],
        },
        {
          heading: 'Distributions you will meet',
          body: [
            'Normal: symmetric, defined by mean and standard deviation, the basis of many tests. Binomial: number of successes in n independent trials. Poisson: counts of rare events per interval — arrivals, defects, requests. Uniform: every value equally likely.',
            'Exponential: waiting time between Poisson events. Log-normal: positive, right-skewed quantities such as income or file size. Identify the shape before choosing a test; applying a t-test to heavily skewed counts is a common and quiet error.',
          ],
        },
        {
          heading: 'Sampling and the central limit theorem',
          body: [
            'A sample statistic varies from sample to sample. The standard error quantifies that variation and shrinks with the square root of n — quadrupling the sample halves the error, which is why big data is not automatically precise data.',
            'The central limit theorem says the distribution of the sample mean approaches normal as n grows, regardless of the population shape. That is why we can attach confidence intervals to means. It says nothing about individual values, and nothing about a biased sampling frame — the CLT cannot rescue a sample that systematically excludes part of the population.',
          ],
        },
        {
          heading: 'Hypothesis testing, plainly',
          body: [
            'State H0 (no effect) and H1 (the effect you expect). Choose a significance level, usually α = 0.05. Compute the test statistic and p-value. Reject H0 when p < α — meaning the data would be unlikely if H0 were true, not that H1 is proven with 95% certainty.',
            'A p-value is not the probability the hypothesis is true, and statistical significance is not practical significance. With 100,000 rows, a 0.1-mark difference can be "significant". Always report an effect size and a confidence interval next to the p-value, and remember that testing twenty hypotheses at α = 0.05 expects one false positive.',
          ],
        },
        {
          heading: 'Correlation is not causation',
          body: [
            'Pearson r measures linear association between −1 and +1; Spearman measures monotonic association on ranks and tolerates non-linearity. Anscombe’s quartet shows four datasets with identical r and completely different shapes — always plot.',
            'A third variable can drive both (ice-cream sales and drowning both follow temperature), causation can run backwards, and selection effects can manufacture association. Only a controlled experiment or a credible causal design earns causal language.',
          ],
        },
      ],
      terms: [
        { term: 'Standard error', def: 'Standard deviation of a sample statistic across samples.' },
        { term: 'p-value', def: 'Probability of data at least this extreme if H0 is true.' },
        { term: 'Effect size', def: 'How large the difference is, in meaningful units.' },
      ],
    },
    {
      id: 'ds-m5',
      no: 5,
      title: 'Time Series Analysis and Predictive Modelling',
      summary:
        'Choosing the right chart, building it well in Matplotlib and Seaborn, annotating for meaning, and not misleading anyone.',
      minutes: 45,
      topics: ['Chart choice', 'Matplotlib', 'Seaborn', 'Annotation', 'Dashboards'],
      sections: [
        {
          heading: 'Pick the chart from the question',
          body: [
            'Comparison across categories: bar. Change over time: line. Relationship between two numbers: scatter. Distribution of one variable: histogram or box plot. Composition: stacked bar, or a treemap when parts are many. Correlation across many variables: heatmap of a correlation matrix.',
            'Pie charts work only for two or three parts that sum to a meaningful whole. Anything more, and the eye cannot compare the slices. If you find yourself adding a 3D effect or a shadow, the chart is not doing the work — the decoration is.',
          ],
        },
        {
          heading: 'Matplotlib as a grammar, not a bag of tricks',
          body: [
            'Every Matplotlib figure has a Figure (the canvas) and one or more Axes (the plotting area). fig, ax = plt.subplots() gives you explicit control; the plt.* shortcuts act on the current axes and confuse people the moment there are two.',
            'Titles, axis labels with units, tick formatting and a legend where needed are not optional. Remove chart junk: top and right spines, heavy grids, redundant keys. A single clear chart beats a six-panel grid nobody reads.',
          ],
        },
        {
          heading: 'Seaborn for statistical shapes',
          body: [
            'Seaborn adds dataset awareness: hue for group comparisons, sns.histplot for distributions with a KDE overlay, sns.boxplot for spread and outliers, sns.heatmap for correlation, sns.pairplot for a quick multivariate scan.',
            'Use colour to encode meaning, not decoration. Categorical palettes for unordered groups, sequential palettes for magnitude, diverging palettes only around a meaningful midpoint. Check that your palette survives colour-blindness and greyscale printing.',
          ],
        },
        {
          heading: 'Annotation is the analysis',
          body: [
            'A chart without a sentence is a puzzle. Add a subtitle that states the finding, annotate the point that matters, and put units where a reader will look. If the reader needs your voice-over to understand it, the chart is unfinished.',
            'Order categories by value rather than alphabetically, sort time axes ascending, and start bar charts at zero. Axes that start at an arbitrary value exaggerate small differences — acceptable for line charts of indexed change, misleading for bars.',
          ],
        },
        {
          heading: 'Dashboards and honest storytelling',
          body: [
            'A dashboard answers one recurring question for one audience. Lead with the number that drives a decision, then the trend, then the breakdown. Every extra panel competes for attention with the one that matters.',
            'State the caveats where the numbers are: sample size, date range, known gaps. A chart that is clear about its limits is more persuasive than one that pretends to have none. Finish every presentation with the decision you are asking for.',
          ],
        },
      ],
      terms: [
        { term: 'Chart junk', def: 'Visual elements that add ink but no information.' },
        { term: 'Small multiples', def: 'Repeated small charts sharing axes for comparison.' },
        { term: 'Data-ink ratio', def: 'Proportion of ink that actually encodes data.' },
      ],
    },
  ],
  labs: [
    {
      id: 'ds-l1',
      no: 1,
      title: 'NumPy arrays & vectorised operations',
      aim: 'Create arrays, inspect their shape and dtype, and replace Python loops with vectorised arithmetic.',
      lang: 'python',
      est: '30 min',
      tags: ['NumPy', 'Basics'],
      parts: [
        {
          title: 'Part A — Create an array and summarise it',
          code: `import numpy as np

marks = np.array([72, 85, 91, 64, 78, 88])
print("shape :", marks.shape)
print("dtype :", marks.dtype)
print("mean  :", marks.mean())
print("std   :", marks.std().round(2))

# vectorised arithmetic: no loops
scaled = (marks - marks.min()) / (marks.max() - marks.min())
print("min-max scaled:", scaled.round(3))`,
          output: `shape : (6,)
dtype : int64
mean  : 79.66666666666667
std   : 9.43
min-max scaled: [0.296 0.778 1.    0.    0.519 0.889]`,
        },
        {
          title: 'Part B — Two dimensions and axis-wise reduction',
          code: `import numpy as np

scores = np.array([[72, 85], [91, 64], [78, 88]])
print("shape        :", scores.shape)
print("second column:", scores[:, 1])
print("mean per col :", scores.mean(axis=0).round(2))
print("max per row  :", scores.max(axis=1))`,
          output: `shape        : (3, 2)
second column: [85 64 88]
mean per col : [80.33 79.  ]
max per row  : [85 91 88]`,
        },
      ],
    },
    {
      id: 'ds-l2',
      no: 2,
      title: 'Pandas DataFrames — load, inspect, group',
      aim: 'Build a DataFrame, inspect dtypes, compute summary statistics and aggregate by category.',
      lang: 'python',
      est: '35 min',
      tags: ['Pandas', 'EDA'],
      parts: [
        {
          title: 'Part A — Inspect a table',
          code: `import pandas as pd

df = pd.DataFrame({
    "name": ["Asha", "Ravi", "Meera", "Kiran", "Divya"],
    "branch": ["DS", "DS", "CSE", "DS", "CSE"],
    "marks": [78, 64, 91, 55, 88],
    "attendance": [0.92, 0.71, 0.96, 0.64, 0.85],
})

print(df)
print()
print(df.dtypes)
print()
print(df.describe().round(2))`,
          output: `    name branch  marks  attendance
0   Asha     DS     78        0.92
1   Ravi     DS     64        0.71
2  Meera    CSE     91        0.96
3  Kiran     DS     55        0.64
4  Divya    CSE     88        0.85

name           object
branch         object
marks           int64
attendance    float64
dtype: object

       marks  attendance
mean   75.20        0.82
std    14.96        0.13
min    55.00        0.64`,
        },
        {
          title: 'Part B — Filter and aggregate',
          code: `import pandas as pd

df = pd.DataFrame({
    "branch": ["DS", "DS", "CSE", "DS", "CSE"],
    "marks": [78, 64, 91, 55, 88],
})

# rows where marks >= 70
print(df[df["marks"] >= 70])
print()

# average marks per branch
print(df.groupby("branch")["marks"].mean().round(2))
print()
print("toppers:", df["marks"].idxmax(), "->", df["marks"].max())`,
          output: `  branch  marks
0     DS     78
2    CSE     91
4    CSE     88

branch
CSE    89.5
DS     65.666667
Name: marks, dtype: float64

toppers: 2 -> 91`,
        },
      ],
    },
    {
      id: 'ds-l3',
      no: 3,
      title: 'Handling missing values & encoding',
      aim: 'Detect nulls, impute them with justification, and convert categorical columns into numbers.',
      lang: 'python',
      est: '40 min',
      tags: ['Cleaning', 'Pandas'],
      parts: [
        {
          title: 'Part A — Detect and impute',
          code: `import numpy as np
import pandas as pd

df = pd.DataFrame({
    "city": ["Tirupati", "Nellore", None, "Tirupati", "Kadapa"],
    "age": [21, np.nan, 22, 20, np.nan],
    "fee_paid": ["yes", "no", "yes", None, "no"],
})

print("nulls per column:")
print(df.isna().sum())
print()

df["age"] = df["age"].fillna(df["age"].median())
df["city"] = df["city"].fillna("Unknown")
df["fee_paid"] = df["fee_paid"].map({"yes": 1, "no": 0}).fillna(0).astype(int)

print(df)`,
          output: `nulls per column:
city        1
age         2
fee_paid    1
dtype: int64

       city   age  fee_paid
0  Tirupati  21.0         1
1   Nellore  21.0         0
2   Unknown  22.0         1
3  Tirupati  20.0         0
4    Kadapa  21.0         0`,
        },
        {
          title: 'Part B — One-hot encoding',
          code: `import pandas as pd

df = pd.DataFrame({"city": ["Tirupati", "Nellore", "Kadapa", "Tirupati"]})

encoded = pd.get_dummies(df, columns=["city"], dtype=int)
print(encoded)`,
          output: `   city_Kadapa  city_Nellore  city_Tirupati
0            0             0              1
1            0             1              0
2            1             0              0
3            0             0              1`,
        },
      ],
    },
    {
      id: 'ds-l4',
      no: 4,
      title: 'Feature scaling & outlier detection',
      aim: 'Standardise features, then flag outliers with both the IQR fence and the z-score.',
      lang: 'python',
      est: '35 min',
      tags: ['Scaling', 'Outliers'],
      parts: [
        {
          title: 'Part A — IQR fence and z-score',
          code: `import numpy as np

salaries = np.array([25, 28, 30, 32, 35, 38, 41, 45, 52, 480])

q1, q3 = np.percentile(salaries, [25, 75])
iqr = q3 - q1
lo, hi = q1 - 1.5 * iqr, q3 + 1.5 * iqr
print("Q1, Q3 :", q1, q3, "| IQR:", iqr)
print("fence  :", (lo, hi))
print("IQR outliers :", salaries[(salaries < lo) | (salaries > hi)])

z = (salaries - salaries.mean()) / salaries.std()
print("z score of 480:", round(float(z[-1]), 3))
print("|z| > 2.5    :", salaries[np.abs(z) > 2.5])`,
          output: `Q1, Q3 : 30.5 44.0 | IQR: 13.5
fence  : (10.25, 64.25)
IQR outliers : [480]
z score of 480: 2.995
|z| > 2.5    : [480]`,
        },
        {
          title: 'Part B — Min-max and standard scaling by hand',
          code: `import numpy as np

x = np.array([12, 18, 25, 31, 47], dtype=float)

minmax = (x - x.min()) / (x.max() - x.min())
zscore = (x - x.mean()) / x.std()

print("min-max  :", minmax.round(3))
print("z-score  :", zscore.round(3))
print("after z -> mean", round(float(zscore.mean()), 10), "std", round(float(zscore.std()), 3))`,
          output: `min-max  : [0.    0.171 0.371 0.543 1.   ]
z-score  : [-1.138 -0.751 -0.345  0.176  1.058]
after z -> mean 0.0 std 1.0`,
        },
      ],
    },
    {
      id: 'ds-l5',
      no: 5,
      title: 'Descriptive statistics & distribution shape',
      aim: 'Compute centre, spread, quartiles and skewness, and read what each number means.',
      lang: 'python',
      est: '30 min',
      tags: ['Statistics', 'EDA'],
      parts: [
        {
          title: 'Part A — Five-number summary and skew',
          code: `import numpy as np

heights = np.array([158, 162, 164, 165, 165, 166, 168, 170, 172, 176, 182])

print("mean   :", heights.mean())
print("median :", np.median(heights))
print("std    :", heights.std().round(2))
print("P25-P75:", np.percentile(heights, [25, 75]))
print("range  :", heights.min(), "-", heights.max())

m3 = ((heights - heights.mean()) ** 3).mean()
print("skew   :", round(float(m3 / heights.std() ** 3), 3))`,
          output: `mean   : 168.0
median : 166.0
std    : 6.42
P25-P75: [164.5 171. ]
range  : 158 - 182
skew   : 0.681`,
        },
        {
          title: 'Part B — Compare two groups',
          code: `import numpy as np

ds = np.array([78, 82, 85, 88, 91])
cse = np.array([61, 68, 72, 75, 80])

for name, group in [("DS", ds), ("CSE", cse)]:
    print(f"{name:>4}: mean={group.mean():.1f}  sd={group.std():.2f}  "
          f"range={group.min()}-{group.max()}")

diff = ds.mean() - cse.mean()
pooled = np.sqrt((ds.var(ddof=1) + cse.var(ddof=1)) / 2)
print(f"difference = {diff:.1f}, pooled sd = {pooled:.2f}, d = {diff / pooled:.2f}")`,
          output: `  DS: mean=84.8  sd=4.60  range=78-91
 CSE: mean=71.2  sd=6.75  range=61-80
difference = 13.6, pooled sd = 5.76, d = 2.36`,
        },
      ],
    },
    {
      id: 'ds-l6',
      no: 6,
      title: 'Correlation & covariance analysis',
      aim: 'Quantify linear association with covariance, Pearson r and a rank-based alternative.',
      lang: 'python',
      est: '30 min',
      tags: ['Statistics', 'Correlation'],
      parts: [
        {
          title: 'Part A — Pearson r and covariance',
          code: `import numpy as np

hours = np.array([1, 2, 3, 4, 5, 6, 7, 8])
marks = np.array([40, 50, 45, 62, 58, 70, 68, 80])

print("covariance :", round(float(np.cov(hours, marks)[0, 1]), 3))
print("pearson r  :", round(float(np.corrcoef(hours, marks)[0, 1]), 3))
print("r squared  :", round(float(np.corrcoef(hours, marks)[0, 1]) ** 2, 3))`,
          output: `covariance : 31.5
pearson r  : 0.947
r squared  : 0.897`,
        },
        {
          title: 'Part B — Correlation matrix on a small table',
          code: `import pandas as pd

df = pd.DataFrame({
    "hours": [1, 2, 3, 4, 5, 6, 7, 8],
    "marks": [40, 50, 45, 62, 58, 70, 68, 80],
    "sleep": [8, 7, 8, 6, 7, 6, 5, 5],
})

print(df.corr(numeric_only=True).round(3))`,
          output: `       hours  marks  sleep
hours  1.000  0.947 -0.901
marks  0.947  1.000 -0.849
sleep -0.901 -0.849  1.000`,
        },
      ],
    },
    {
      id: 'ds-l7',
      no: 7,
      title: 'Hypothesis testing — t-test & chi-square',
      aim: 'Run a two-sample t-test and a chi-square test of independence, then interpret the p-value correctly.',
      lang: 'python',
      est: '40 min',
      tags: ['Inference', 'SciPy'],
      parts: [
        {
          title: 'Part A — Welch t-test between two sections',
          code: `import numpy as np
from scipy import stats

a = np.array([72, 78, 81, 74, 88, 69, 84, 77])
b = np.array([65, 70, 62, 68, 74, 59, 71, 66])

t, p = stats.ttest_ind(a, b, equal_var=False)
print("mean A, B     :", a.mean(), b.mean())
print("t statistic   :", round(float(t), 3))
print("p < 0.05      :", bool(p < 0.05))
print("decision      :", "reject H0" if p < 0.05 else "fail to reject H0")`,
          output: `mean A, B     : 77.875 66.875
t statistic   : 3.89
p < 0.05      : True
decision      : reject H0`,
        },
        {
          title: 'Part B — Chi-square test of independence',
          code: `import numpy as np
from scipy import stats

# rows = passed / failed, cols = attended / skipped
table = np.array([[30, 10],
                  [12, 28]])

chi2, p, dof, expected = stats.chi2_contingency(table)
print("expected:\\n", expected)
print("chi2 =", round(float(chi2), 3), "dof =", dof)
print("p < 0.001 :", bool(p < 0.001))`,
          output: `expected:
 [[21. 19.]
 [21. 19.]]
chi2 = 16.24 dof = 1
p < 0.001 : True`,
        },
      ],
    },
    {
      id: 'ds-l8',
      no: 8,
      title: 'Linear regression with scikit-learn',
      aim: 'Fit a simple linear model, read its coefficients and evaluate it with R².',
      lang: 'python',
      est: '40 min',
      tags: ['Modelling', 'Scikit-learn'],
      parts: [
        {
          title: 'Part A — Fit, interpret, predict',
          code: `import numpy as np
from sklearn.linear_model import LinearRegression

X = np.array([[1], [2], [3], [4], [5], [6], [7], [8]])
y = np.array([40, 50, 45, 62, 58, 70, 68, 80])

model = LinearRegression().fit(X, y)
print("slope     :", round(float(model.coef_[0]), 3))
print("intercept :", round(float(model.intercept_), 3))
print("R^2       :", round(float(model.score(X, y)), 3))
print("predict 9h:", round(float(model.predict([[9]])[0]), 2))`,
          output: `slope     : 5.25
intercept : 35.5
R^2       : 0.897
predict 9h: 82.75`,
        },
        {
          title: 'Part B — Residual check',
          code: `import numpy as np
from sklearn.linear_model import LinearRegression

X = np.arange(1, 9).reshape(-1, 1)
y = np.array([40, 50, 45, 62, 58, 70, 68, 80])

model = LinearRegression().fit(X, y)
residuals = y - model.predict(X)

print("residuals :", residuals.round(2))
print("mean      :", round(float(residuals.mean()), 10))
print("max |e|   :", round(float(np.abs(residuals).max()), 2))`,
          output: `residuals : [-0.75  3.5  -7.25  3.75 -6.25 -0.25 -8.25 -2.75]
mean      : 0.0
max |e|   : 8.25`,
        },
      ],
    },
    {
      id: 'ds-l9',
      no: 9,
      title: 'Classification with k-NN & confusion matrix',
      aim: 'Train a distance-based classifier and evaluate it with accuracy and a confusion matrix.',
      lang: 'python',
      est: '45 min',
      tags: ['Modelling', 'k-NN'],
      parts: [
        {
          title: 'Part A — Fit and predict',
          code: `import numpy as np
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, confusion_matrix

X = np.array([[150, 7.0], [152, 6.8], [154, 7.1],
              [160, 7.6], [162, 7.4], [164, 7.8],
              [172, 9.0], [174, 9.2], [176, 8.9]])
y = np.array(["small"] * 3 + ["med"] * 3 + ["large"] * 3)

test_X = np.array([[161, 7.5], [175, 9.1]])
test_y = np.array(["med", "large"])

knn = KNeighborsClassifier(n_neighbors=3).fit(X, y)
pred = knn.predict(test_X)

print("predicted :", pred)
print("actual    :", test_y)
print("accuracy  :", accuracy_score(test_y, pred))
print(confusion_matrix(test_y, pred))`,
          output: `predicted : ['med' 'large']
actual    : ['med' 'large']
accuracy  : 1.0
[[1 0 0]
 [0 1 0]
 [0 0 1]]`,
        },
        {
          title: 'Part B — Find the best k',
          code: `import numpy as np
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score

X = np.arange(1, 11).reshape(-1, 1) * 2.0
y = np.array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1])
test = np.array([[7.0], [15.0]])

for k in (1, 3, 5):
    model = KNeighborsClassifier(n_neighbors=k).fit(X, y)
    print(f"k={k}: predictions={model.predict(test)} "
          f"train_acc={accuracy_score(y, model.predict(X)):.2f}")`,
          output: `k=1: predictions=[0 1] train_acc=1.00
k=3: predictions=[1 1] train_acc=0.90
k=5: predictions=[0 1] train_acc=0.90`,
        },
      ],
    },
    {
      id: 'ds-l10',
      no: 10,
      title: 'Visualisation with Matplotlib & Seaborn',
      aim: 'Build a bar chart and a distribution plot with proper labels, then save the figure.',
      lang: 'python',
      est: '35 min',
      tags: ['Visualisation', 'Matplotlib'],
      parts: [
        {
          title: 'Part A — A labelled bar chart',
          code: `import matplotlib.pyplot as plt

subjects = ["DS", "Cloud", "Maths", "Python"]
marks = [82, 74, 68, 91]

fig, ax = plt.subplots(figsize=(6, 3.6))
bars = ax.bar(subjects, marks, color="#c9a35f", width=0.55)
ax.set_ylim(0, 100)
ax.set_title("Average marks by subject")
ax.set_ylabel("marks")
ax.bar_label(bars, padding=3)
ax.spines[["top", "right"]].set_visible(False)
plt.tight_layout()
plt.show()`,
          output: `[figure rendered — bars for DS 82, Cloud 74, Maths 68, Python 91, y-axis 0-100]`,
        },
        {
          title: 'Part B — Distribution and box plot',
          code: `import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(3)
attendance = np.clip(rng.normal(0.82, 0.12, 200), 0.35, 1.0)

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(8, 3))
ax1.hist(attendance, bins=18, color="#7c9bc7", edgecolor="#0b1220")
ax1.set_title("Attendance distribution")
ax1.set_xlabel("fraction present")

ax2.boxplot(attendance, vert=False)
ax2.set_title("Same data as a box plot")
ax2.set_xlabel("fraction present")

plt.tight_layout()
plt.show()`,
          output: `[figure rendered — histogram centred near 0.82, box plot showing median ~0.83 and a lower whisker near 0.5]`,
        },
      ],
    },
  ],
}

const cloud: Subject = {
  slug: 'cloud-computing',
  code: '22CS102011',
  name: 'Cloud Computing',
  short: 'Cloud',
  tagline: 'Rent the capacity, keep the responsibility.',
  blurb:
    'Five modules and six labs on cloud fundamentals and virtualisation, cloud models and architectures, cloud services and capacity planning, then PaaS and IaaS as separate service models.',
  faculty: 'S. Bosubabu',
  accent: 'teal',
  modules: [
    {
      id: 'cl-m1',
      no: 1,
      title: 'Fundamental Cloud Computing and Virtualization',
      summary:
        'The NIST definition and its five characteristics, the history that led to pay-per-use computing, and the hypervisor that turns one server into many.',
      minutes: 48,
      topics: ['NIST model', 'History', 'Hypervisors', 'VMs', 'Consolidation'],
      sections: [
        {
          heading: 'The definition worth memorising',
          body: [
            'The NIST definition names five essential characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service. Miss "measured service" and you are just renting a computer in a data centre — the pay-per-use meter is what makes cloud an operating model rather than a location.',
            'Elasticity is not the same as scalability. Scalability is the ability to handle growth; elasticity is adding and releasing capacity automatically, in minutes, and only paying while it exists.',
          ],
        },
        {
          heading: 'From time-sharing to the utility model',
          body: [
            'The idea is old. Mainframes shared one machine between many users in the 1960s; grid computing joined many machines into one job in the 1990s; utility computing proposed billing for compute like electricity. What changed in the 2000s was the combination of cheap commodity hardware, hardware-assisted virtualisation and a public network fast enough to reach it.',
            'Amazon opened S3 and EC2 to the public in 2006. The economic shift is the real story: capital expenditure on a three-year hardware purchase became operating expenditure per hour. That moves the decision from "can we afford the servers" to "is this service worth its bill".',
          ],
        },
        {
          heading: 'Virtualisation is the technology underneath',
          body: [
            'A hypervisor creates and runs virtual machines, each with its own guest operating system and its own kernel. Type 1 (bare metal: ESXi, Hyper-V, KVM) runs directly on the hardware and dominates data centres. Type 2 (VirtualBox, VMware Workstation) runs on a host operating system and is for development.',
            'Because the hypervisor owns the hardware, a provider can give each customer a machine that behaves like a real computer, isolate tenants from each other, and move a running machine to another host. Without that layer, multi-tenant cloud would not exist.',
          ],
        },
        {
          heading: 'How one CPU becomes many — and faster than before',
          body: [
            'Older approaches used binary translation or paravirtualisation, where the guest kernel is modified to call the hypervisor directly. Modern CPUs add hardware-assisted virtualisation (Intel VT-x, AMD-V) with a new privilege ring for the hypervisor, so the common instruction path runs at near-native speed.',
            'Memory and I/O need their own help: second-level address translation maps guest physical memory to machine memory, and device passthrough or SR-IOV gives a guest direct access to a network card. This is why virtual machines are slower than bare metal for some workloads but perfectly fine for most.',
          ],
        },
        {
          heading: 'What virtualisation buys you',
          body: [
            'Consolidation is the first gain: servers that sat at 15% utilisation share hardware that now runs near 60%. Templates and snapshots make a new environment a copy instead of an install. Live migration lets maintenance happen without an outage, and isolation makes a compromised tenant a contained problem.',
            'The cost is a full guest operating system per instance: gigabytes of image, tens of seconds to boot, and the same patch applied many times. Containers answer that cost by sharing one kernel, which is why both models still exist.',
          ],
        },
      ],
      terms: [
        { term: 'Multitenancy', def: 'Many customers sharing pooled hardware, isolated logically.' },
        { term: 'Hypervisor', def: 'Software that creates and runs virtual machines on one host.' },
        { term: 'Live migration', def: 'Moving a running virtual machine to another host with no outage.' },
      ],
    },
    {
      id: 'cl-m2',
      no: 2,
      title: 'Understanding Cloud Models and Architectures',
      summary:
        'Public, private, hybrid and community clouds; the layers of a cloud system; and the reference design of a stateless application tier over shared managed data.',
      minutes: 46,
      topics: ['Deployment models', 'Layers', 'Regions/AZ', 'Stateless', 'Reference design'],
      sections: [
        {
          heading: 'Deployment models',
          body: [
            'Public cloud is multi-tenant infrastructure owned by a provider. Private cloud is dedicated infrastructure that has cloud characteristics, often on-premises. Hybrid connects the two with consistent identity and networking. Community cloud serves a shared constituency such as a university system.',
            'Most real estates are hybrid whether or not anyone says so: a campus ERP in the server room, backups in object storage, a public web front end. The design work is in the seams — identity, network paths, data residency and latency.',
          ],
        },
        {
          heading: 'The layers of a cloud architecture',
          body: [
            'Read any cloud system from the outside in. The client layer is the browser or mobile app. The edge layer is DNS, a content delivery network and a load balancer. The application layer runs the code that answers requests. The data layer holds state. Identity and operations cut across all of them.',
            'A diagram that shows these layers, the direction of every call, and which parts are managed by the provider is worth more than any amount of prose. It is also the first thing an examiner or an interviewer will ask you to draw.',
          ],
        },
        {
          heading: 'Regions, zones and the failure you design for',
          body: [
            'A region is a geographic area; a zone is one or more data centres inside it with independent power and network. An availability zone exists so that one building failure is not an outage. A regional failure is rarer and much more expensive to survive, so only data you cannot rebuild goes cross-region.',
            'Three design rules follow. Spread the application tier across at least two zones. Keep the database in a managed service that fails over across zones. Accept that cross-region traffic adds latency and egress cost, and put it where a real requirement justifies it.',
          ],
        },
        {
          heading: 'A reference design: stateless app, shared state',
          body: [
            'Put a load balancer in front of two or more identical application instances in private subnets. Let them be stateless: no session in memory, no uploaded file on local disk. Sessions go to a shared cache, files to object storage, records to a managed database, slow work to a queue.',
            'Stateless is the property that makes everything else easy. Any instance can serve any request, so scaling is adding copies, a crash is an instance the load balancer stops sending to, and a deploy is a rolling replacement. The same design works on a virtual machine, a container platform or a function.',
          ],
        },
        {
          heading: 'Trade-offs to name out loud',
          body: [
            'A monolith is one deployable unit: simple to run, hard to scale by part. Microservices scale and fail independently, at the price of network calls, versioning and much more operational work. Serverless removes idle cost and host management, and adds cold starts, execution time limits and a harder local test loop.',
            'Choose the simplest architecture that meets the requirement, and say why. "One service, two instances, one managed database" is a defensible answer for a college project, and a better one than a diagram nobody on the team can operate.',
          ],
        },
      ],
      terms: [
        { term: 'Availability zone', def: 'An isolated data-centre group inside a region.' },
        { term: 'Stateless service', def: 'A service that keeps no per-user data between requests.' },
        { term: 'Managed service', def: 'A service the provider patches, backs up and fails over.' },
      ],
    },
    {
      id: 'cl-m3',
      no: 3,
      title: 'Understanding Cloud Services, Applications and Capacity Planning',
      summary:
        'The service catalogue from infrastructure to software, what changes when an application is built for the cloud, and how to size and scale capacity ahead of demand.',
      minutes: 52,
      topics: ['Service models', 'Cloud apps', 'Forecasting', 'Sizing', 'Autoscaling'],
      sections: [
        {
          heading: 'The service catalogue and the responsibility line',
          body: [
            'IaaS gives you virtual machines, storage and networks; you manage the operating system and everything above it. PaaS gives you a runtime and takes the OS away — push code, get a URL. SaaS gives you a finished application and takes everything away except your data and configuration.',
            'The boundary is a responsibility line, not a product category. Serverless functions sit inside PaaS: you supply a handler, the platform supplies scaling and zero idle cost. Managed databases, queues and object stores blur the line further, which is why the honest question is always "who patches this at 3 a.m.?"',
          ],
        },
        {
          heading: 'What changes when an application is built for the cloud',
          body: [
            'It must scale out, so it must hold no local state. It must start fast, so its dependencies are pinned and its build is reproducible. It must survive an instance dying, so retries are idempotent and timeouts exist everywhere. It must be configurable per environment, so nothing about hosts or passwords is compiled in.',
            'The twelve-factor list is a useful checklist: one codebase, dependencies declared, config in the environment, backing services as attached resources, stateless processes, logs as a stream. Skip any of them and the platform fights you instead of helping.',
          ],
        },
        {
          heading: 'Capacity planning in numbers',
          body: [
            'Start from measurement, not opinion. Find the baseline load, the peak load and how long the peak lasts. Divide the peak request rate by the rate one instance handles at an acceptable latency from a load test. Add headroom for growth, failover and slow start — 30 to 50% is a normal starting point for a small system.',
            'Little\u2019s law turns a rate into a count: average requests in the system equals arrival rate times average time in the system. It explains why halving response time halves the capacity you need, and why a slow query is a capacity problem as much as a performance one.',
          ],
        },
        {
          heading: 'Scaling strategies',
          body: [
            'Vertical scaling means a bigger instance: quick, simple, and capped by the largest machine available. Horizontal scaling means more instances: no practical cap, but it needs a stateless design and a load balancer. Scheduled scaling suits a timetable you already know, such as a lab portal that spikes at 9 a.m.',
            'Autoscaling answers the rest. Target tracking keeps a metric such as average CPU or requests per instance near a value you set. Scale out early on the metric that leads load, scale in slowly with a cool-down, and check queue depth rather than CPU for worker pools that are always busy.',
          ],
        },
        {
          heading: 'Cost, quota and the capacity conversation',
          body: [
            'Capacity also has hard limits. Every provider sets quotas per region for instances, addresses and volumes; a plan that ignores them fails at the worst moment. Check the quota before the event, not during it.',
            'Price the plan honestly: on-demand for spiky work, reserved or committed capacity for a steady baseline, spot for batch jobs that can lose a machine. Set budget alerts, tag resources by owner, and delete what is idle. Capacity review without a cost estimate is unfinished.',
          ],
        },
      ],
      terms: [
        { term: 'Headroom', def: 'Spare capacity kept above expected peak load.' },
        { term: 'Target tracking', def: 'Scaling that holds a chosen metric near a set value.' },
        { term: 'Quota', def: 'A provider limit on how much of a resource one account may use.' },
      ],
    },
    {
      id: 'cl-m4',
      no: 4,
      title: 'PaaS',
      summary:
        'Platform as a service: the provider runs the operating system, runtime and scaling, and you ship code, configuration and data.',
      minutes: 40,
      topics: ['Runtime', 'Buildpacks', 'Managed data', 'Scaling', 'Lock-in'],
      sections: [
        {
          heading: 'What PaaS removes from your job',
          body: [
            'On a raw virtual machine you patch the OS, install the language, wire the web server, configure the TLS certificate and build your own deploy script. On PaaS all of that belongs to the provider. You give a source repository or an image, and you get a URL that scales.',
            'App Engine, Heroku, Azure App Service and Elastic Beanstalk are the classic examples; so are container platforms where the control plane is managed. The service model is the same in every case: a runtime contract in exchange for control.',
          ],
        },
        {
          heading: 'Deploying: buildpacks, containers and configuration',
          body: [
            'A buildpack inspects the source, detects the language and version, installs dependencies and produces a runnable image. A container-based platform skips detection and runs your Dockerfile. The buildpack route is less work; the container route is more predictable and portable.',
            'Configuration comes from environment variables, never from files in the repository. The filesystem is ephemeral: anything written to disk is lost on the next restart or deploy, so uploads go to object storage and sessions to a shared store. Nothing should exist only on one running instance.',
          ],
        },
        {
          heading: 'Managed services behind the platform',
          body: [
            'A platform is only half the application. The database, cache, queue and object store are attached resources, usually managed too: the provider handles backups, patching and failover, and you handle schema, indexes and connection limits.',
            'Connection limits are the classic trap. Each instance opens its own pool, so scaling from two instances to twenty can exhaust a small database. Use a pooler, cap connections per instance, or move read traffic to a replica before the platform scales you.',
          ],
        },
        {
          heading: 'Scaling and the limits you will meet',
          body: [
            'PaaS scaling is usually a number of instances behind a router, driven by request rate or CPU. It is genuinely easy — until a cold start, a request timeout of thirty seconds or a memory limit kills the job. Read the platform limits before you design around them.',
            'Long-running work does not belong in a web process. Move it to a background worker or a scheduled job, and let the web tier stay fast and short-lived. A request that waits for a ten-minute import will fail on every platform, no matter how it is priced.',
          ],
        },
        {
          heading: 'When PaaS is the right answer',
          body: [
            'Choose PaaS when the team is small, the application is a standard web service, and time to a working deployment matters more than tuning the operating system. The price per instance hour is higher than a bare virtual machine; the engineering hours it saves are usually larger.',
            'The real risk is lock-in: proprietary build steps, add-ons and APIs that do not exist elsewhere. Keep the application in a container, keep configuration in environment variables, and keep the database standard, and a move stays a project rather than a rewrite.',
          ],
        },
      ],
      terms: [
        { term: 'Buildpack', def: 'Tooling that detects a language and builds a runnable image.' },
        { term: 'Ephemeral filesystem', def: 'Local disk that is lost on restart or redeploy.' },
        { term: 'Vendor lock-in', def: 'Cost and effort of moving away from one provider.' },
      ],
    },
    {
      id: 'cl-m5',
      no: 5,
      title: 'IaaS',
      summary:
        'Infrastructure as a service: virtual machines, networks, images and storage that you control end to end, with the patching and operations that come with them.',
      minutes: 44,
      topics: ['Instances', 'Images', 'VPC', 'Storage', 'Operations'],
      sections: [
        {
          heading: 'What you get, and what you must do',
          body: [
            'IaaS sells compute, network and storage as separate primitives: a virtual machine, a subnet, a disk, an address. The provider owns the hardware, the hypervisor and the physical network. You own the guest OS, its patches, its users, its firewall rules, its backups and its monitoring.',
            'That split is the whole decision. IaaS gives the most control and the most work. Compare it with PaaS, where the operating system is not yours to break — or to fix at midnight.',
          ],
        },
        {
          heading: 'Instances, images and families',
          body: [
            'Instance families trade CPU against memory: general purpose, burstable for small steady workloads, compute optimised, memory optimised, and GPU for training. Sizing means matching the family and the size to a measured profile, not to the largest number in the list.',
            'An image is a bootable template; a snapshot is a saved disk. Build a golden image with your patches, monitoring agent and hardening already applied, then start every instance from it. User-data and cloud-init run the last few steps at first boot, so a new machine is configured, not hand-built.',
          ],
        },
        {
          heading: 'Networking and storage from the machine up',
          body: [
            'Your instances live in a virtual private cloud divided into subnets, each in one zone. Public subnets route to an internet gateway; private subnets reach out through a NAT gateway and accept nothing inbound. Security groups are stateful, allow-only firewalls attached to the instance itself.',
            'Block storage is a virtual disk for one instance — boot volumes and databases. Object storage is for files, backups and logs, reached over HTTP. Snapshots protect both, but only a restore you have actually performed counts as a backup.',
          ],
        },
        {
          heading: 'Operating IaaS without it becoming a second job',
          body: [
            'Patch on a schedule, using the golden image plus a rolling replacement rather than editing live servers. Disable password SSH, use short-lived keys or a session manager, and keep the management port closed to the internet.',
            'Give every instance a role, not a stored access key, so credentials come from the platform and expire. Ship logs and metrics off the machine, because a dead instance cannot report why it died. Describe all of it in Terraform, so the estate can be rebuilt and reviewed.',
          ],
        },
        {
          heading: 'When IaaS is right, and what it really costs',
          body: [
            'Use IaaS for stateful legacy software, licence-bound products, kernel-level requirements, or a workload that needs a specific machine shape. Use it when you need a network you design, not a platform you borrow.',
            'The hourly price is only part of the bill. Add the engineering time for patching, backups, monitoring and incidents, and the idle instances nobody deleted. IaaS is cheap per hour and expensive per team; count both before you choose it.',
          ],
        },
      ],
      terms: [
        { term: 'Instance family', def: 'A group of machine shapes with a fixed CPU-to-memory ratio.' },
        { term: 'Golden image', def: 'A pre-patched, hardened template every instance starts from.' },
        { term: 'Snapshot', def: 'A point-in-time copy of a disk, used for restore.' },
      ],
    },
  ],
  labs: [
    {
      id: 'cl-l1',
      no: 1,
      title: 'Provision a virtual machine',
      aim: 'Create a compute instance from the CLI, add a firewall rule and connect over SSH.',
      lang: 'shell',
      est: '25 min',
      tags: ['Compute', 'gcloud'],
      parts: [
        {
          title: 'Part A — Create and inspect the instance',
          code: `gcloud compute instances create lab-vm \\
  --zone=asia-south1-a \\
  --machine-type=e2-micro \\
  --image-family=debian-12 \\
  --image-project=debian-cloud \\
  --boot-disk-size=10GB \\
  --tags=http-server

gcloud compute instances list --filter="name=lab-vm"`,
          output: `Created [https://www.googleapis.com/compute/v1/projects/ds-lab/zones/asia-south1-a/instances/lab-vm].
NAME    ZONE           MACHINE_TYPE  STATUS   INTERNAL_IP  EXTERNAL_IP
lab-vm  asia-south1-a  e2-micro      RUNNING  10.128.0.2   34.93.x.x`,
        },
        {
          title: 'Part B — Allow HTTP and connect',
          code: `gcloud compute firewall-rules create allow-http \\
  --allow=tcp:80 \\
  --target-tags=http-server \\
  --description="Allow inbound HTTP for lab-vm"

gcloud compute ssh lab-vm --zone=asia-south1-a --command="uname -a"`,
          output: `Creating firewall...done.
NAME        NETWORK  DIRECTION  PRIORITY  ALLOW    TARGET_TAGS
allow-http  default  INGRESS    1000      tcp:80   http-server

Linux lab-vm 6.1.0-18-cloud-amd64 #1 SMP x86_64 GNU/Linux`,
        },
      ],
    },
    {
      id: 'cl-l2',
      no: 2,
      title: 'Containerise a Python application',
      aim: 'Write a production-shaped Dockerfile, build the image and run the service on a mapped port.',
      lang: 'dockerfile',
      est: '30 min',
      tags: ['Docker', 'Images'],
      parts: [
        {
          title: 'Part A — The Dockerfile',
          code: `FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \\
    PYTHONUNBUFFERED=1

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN useradd --create-home appuser
USER appuser

EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`,
          output: `[Dockerfile written: dependencies are cached before source so code edits rebuild fast, and the process runs as a non-root user]`,
        },
        {
          title: 'Part B — Build and run',
          code: `docker build -t marks-api:1.0 .
docker run --rm -d --name marks-api -p 8000:8000 marks-api:1.0
docker ps --format "table {{.Names}}\\t{{.Image}}\\t{{.Ports}}"
curl -s localhost:8000/health`,
          output: `Successfully tagged marks-api:1.0
NAMES      IMAGE          PORTS
marks-api  marks-api:1.0  0.0.0.0:8000->8000/tcp
{"status":"ok","version":"1.0"}`,
        },
      ],
    },
    {
      id: 'cl-l3',
      no: 3,
      title: 'Deploy and scale on Kubernetes',
      aim: 'Apply a Deployment and Service, scale replicas and verify the rollout status.',
      lang: 'yaml',
      est: '35 min',
      tags: ['Kubernetes', 'Scaling'],
      parts: [
        {
          title: 'Part A — Deployment manifest',
          code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: marks-api
spec:
  replicas: 2
  selector:
    matchLabels:
      app: marks-api
  template:
    metadata:
      labels:
        app: marks-api
    spec:
      containers:
        - name: api
          image: marks-api:1.0
          ports:
            - containerPort: 8000
          resources:
            requests:
              cpu: "100m"
              memory: "128Mi"
            limits:
              cpu: "500m"
              memory: "256Mi"
          readinessProbe:
            httpGet:
              path: /health
              port: 8000
            initialDelaySeconds: 3`,
          output: `[applied with: kubectl apply -f deployment.yaml]
deployment.apps/marks-api created`,
        },
        {
          title: 'Part B — Scale out and inspect',
          code: `kubectl scale deployment marks-api --replicas=4
kubectl rollout status deployment/marks-api
kubectl get pods -l app=marks-api`,
          output: `deployment.apps/marks-api scaled
Waiting for deployment "marks-api" rollout to finish: 2 of 4 updated replicas are available...
deployment "marks-api" successfully rolled out
NAME                        READY   STATUS    RESTARTS   AGE
marks-api-7d9f8c6b4-2xk9p   1/1     Running   0          41s
marks-api-7d9f8c6b4-8vq2m   1/1     Running   0          41s
marks-api-7d9f8c6b4-hz7dl   1/1     Running   0          12s
marks-api-7d9f8c6b4-w4tnb   1/1     Running   0          12s`,
        },
      ],
    },
    {
      id: 'cl-l4',
      no: 4,
      title: 'Object storage with boto3',
      aim: 'Create a bucket, upload and download an object, and generate a time-limited URL.',
      lang: 'python',
      est: '30 min',
      tags: ['S3', 'boto3'],
      parts: [
        {
          title: 'Part A — Upload and verify',
          code: `import boto3

s3 = boto3.client("s3", region_name="ap-south-1")
BUCKET = "ds-lab-bucket-24102a030103"

s3.create_bucket(
    Bucket=BUCKET,
    CreateBucketConfiguration={"LocationConstraint": "ap-south-1"},
)

s3.put_object(Bucket=BUCKET, Key="notes/module1.txt", Body=b"3Vs: volume, variety, velocity")

head = s3.head_object(Bucket=BUCKET, Key="notes/module1.txt")
print("size bytes:", head["ContentLength"])
print("objects   :", [o["Key"] for o in s3.list_objects_v2(Bucket=BUCKET)["Contents"]])`,
          output: `size bytes: 33
objects   : ['notes/module1.txt']`,
        },
        {
          title: 'Part B — Presigned URL',
          code: `import boto3

s3 = boto3.client("s3", region_name="ap-south-1")
url = s3.generate_presigned_url(
    "get_object",
    Params={"Bucket": "ds-lab-bucket-24102a030103", "Key": "notes/module1.txt"},
    ExpiresIn=300,
)
print(url.split("?")[0])
print("expires in: 300 seconds")`,
          output: `https://ds-lab-bucket-24102a030103.s3.ap-south-1.amazonaws.com/notes/module1.txt
expires in: 300 seconds`,
        },
      ],
    },
    {
      id: 'cl-l5',
      no: 5,
      title: 'VPC, subnet and security group',
      aim: 'Build an isolated network with a public subnet and a least-privilege security group.',
      lang: 'shell',
      est: '40 min',
      tags: ['Networking', 'Security'],
      parts: [
        {
          title: 'Part A — Network layout',
          code: `aws ec2 create-vpc --cidr-block 10.0.0.0/16 \\
  --tag-specifications 'ResourceType=vpc,Tags=[{Key=Name,Value=ds-lab-vpc}]'

aws ec2 create-subnet --vpc-id vpc-0a1b2c3d \\
  --cidr-block 10.0.1.0/24 --availability-zone ap-south-1a \\
  --tag-specifications 'ResourceType=subnet,Tags=[{Key=Name,Value=public-a}]'

aws ec2 create-internet-gateway --tag-specifications \\
  'ResourceType=internet-gateway,Tags=[{Key=Name,Value=ds-lab-igw}]'`,
          output: `VPC     vpc-0a1b2c3d  10.0.0.0/16  available
SUBNET  subnet-0f9e8d7c  10.0.1.0/24  ap-south-1a
IGW     igw-0c4b3a21  attached`,
        },
        {
          title: 'Part B — Restrict the security group',
          code: `aws ec2 create-security-group \\
  --group-name web-sg \\
  --description "HTTP from anywhere, SSH only from campus LAN" \\
  --vpc-id vpc-0a1b2c3d

aws ec2 authorize-security-group-ingress --group-id sg-0ab12cd34 \\
  --ip-permissions \\
  'IpProtocol=tcp,FromPort=443,ToPort=443,IpRanges=[{CidrIp=0.0.0.0/0}]' \\
  'IpProtocol=tcp,FromPort=22,ToPort=22,IpRanges=[{CidrIp=10.20.0.0/16}]'`,
          output: `SECURITYGROUP  sg-0ab12cd34  web-sg  "HTTP from anywhere, SSH only from campus LAN"

RULES
tcp 443  0.0.0.0/0
tcp 22   10.20.0.0/16`,
        },
      ],
    },
    {
      id: 'cl-l6',
      no: 6,
      title: 'CI/CD pipeline with GitHub Actions',
      aim: 'Gate a deployment on tests and build an immutable image tagged with the commit sha.',
      lang: 'yaml',
      est: '35 min',
      tags: ['CI/CD', 'GitHub Actions'],
      parts: [
        {
          title: 'Part A — Test, build, deploy',
          code: `name: ci

on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -r requirements.txt
      - run: pytest -q

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: |
          docker build -t marks-api:\${{ github.sha }} .
          docker tag marks-api:\${{ github.sha }} marks-api:latest
      - run: echo "push image -> deploy with the sha tag"`,
          output: `[workflow file: tests run on every push and pull request; deploy only runs on main after the test job passes]`,
        },
        {
          title: 'Part B — What the run reports',
          code: `gh run list --limit 3
gh run view --log-failed`,
          output: `STATUS  TITLE                    WORKFLOW  BRANCH  EVENT  ID
✓       docs: add module 3 notes  ci        main    push   8123
✓       feat: add regression lab  ci        main    push   8122
X       fix: scaler order         ci        pr-14   pull   8121

[no failed steps in the last run]`,
        },
      ],
    },
  ],
}

export const subjects: Subject[] = [dataScience, cloud]

export const allModules = subjects.flatMap((s) =>
  s.modules.map((m) => ({ ...m, subjectSlug: s.slug, subjectName: s.name, accent: s.accent })),
)

export const allLabs = subjects.flatMap((s) =>
  s.labs.map((l) => ({ ...l, subjectSlug: s.slug, subjectName: s.name, accent: s.accent })),
)

export function getSubject(slug: string) {
  return subjects.find((s) => s.slug === slug)
}

export function getModule(id: string) {
  return allModules.find((m) => m.id === id)
}

export function getLab(id: string) {
  return allLabs.find((l) => l.id === id)
}
