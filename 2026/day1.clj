(ns day1
  (:require [clojure.string :as str]))

(defn read-input [path]
  (str/split-lines (str/trim (slurp path))))

(defn solution [input op]
  (->> input
  (frequencies)
  (sort-by val op)
  (take 3)
  (map first)
  (map parse-long)
  (reduce *)))

(defn -main [& _]
  (println "Hello, World!")
  (let [lines (read-input "input.txt")]
    (println "Part One:")
    (println (solution lines >))
    (println "Part Two:")
    (println (solution lines <))))

