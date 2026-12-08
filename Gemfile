# frozen_string_literal: true

source "https://rubygems.org"
gemspec

gem "jekyll", ENV["JEKYLL_VERSION"] if ENV["JEKYLL_VERSION"]
gem "kramdown-parser-gfm" if ENV["JEKYLL_VERSION"] == "~> 3.9"

# Needed for local builds on Ruby >= 3.4/4.0 (no longer default gems)
gem "logger"
gem "csv"
gem "base64"
gem "bigdecimal"
