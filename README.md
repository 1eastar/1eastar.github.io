# Dongjin Kang's Website

## Updates

Edit the YAML files in `_data` to update personal information and content. The Vitæ timeline is managed separately in `_data/vitae.yml`. Section titles and order are defined in `_data/homepage.yml`.

Research project pages live in `project/`. Edit WebVariants metadata, links, and results in `_data/projects/webvariants.yml`. Add the arXiv and repository URLs to `paper_url` and `code_url` when released.

## Local Preview

```sh
bundle install
bundle exec jekyll serve --host 127.0.0.1 --livereload
```

Open <http://127.0.0.1:4000>. Changes reload automatically. Restart the server after editing `_config.yml`.

Build the site with:

```sh
bundle exec jekyll build
```

## External Libraries

- [Jekyll](https://jekyllrb.com/)
- [Skeleton](http://getskeleton.com/)
- [Font Awesome](https://fontawesome.com/v4/)
- [Academicons](https://jpswalsh.github.io/academicons/)
- [Raleway](https://fonts.google.com/specimen/Raleway)
- [Inter](https://fonts.google.com/specimen/Inter)

See [THIRD_PARTY.md](THIRD_PARTY.md) for design sources and licenses.
