// URL: https://restcountries.com/v3.1/all?fields=name,capital,region,subregion,population,area,languages,currencies,borders,timezones,flags

const data = [
  {
    "name": {
      "common": "Afghanistan",
      "official": "Islamic Republic of Afghanistan"
    },
    "capital": ["Kabul"],
    "region": "Asia",
    "subregion": "Southern Asia",
    "population": 40218234,
    "area": 652230,
    "languages": {
      "prs": "Dari",
      "pus": "Pashto",
      "tuk": "Turkmen"
    },
    "currencies": {
      "AFN": {
        "name": "Afghan afghani",
        "symbol": "؋"
      }
    },
    "borders": ["IRN", "PAK", "TKM", "UZB", "TJK", "CHN"],
    "timezones": ["UTC+04:30"],
    "flags": {
      "png": "https://flagcdn.com/w320/af.png",
      "svg": "https://flagcdn.com/af.svg"
    }
  },
  {
    "name": {
      "common": "Albania",
      "official": "Republic of Albania"
    },
    "capital": ["Tirana"],
    "region": "Europe",
    "subregion": "Southeast Europe",
    "population": 2837743,
    "area": 28748,
    "languages": {
      "sqi": "Albanian"
    },
    "currencies": {
      "ALL": {
        "name": "Albanian lek",
        "symbol": "L"
      }
    },
    "borders": ["MNE", "GRC", "MKD", "XKX"],
    "timezones": ["UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/al.png",
      "svg": "https://flagcdn.com/al.svg"
    }
  },
  {
    "name": {
      "common": "Algeria",
      "official": "People's Democratic Republic of Algeria"
    },
    "capital": ["Algiers"],
    "region": "Africa",
    "subregion": "Northern Africa",
    "population": 44700000,
    "area": 2381741,
    "languages": {
      "ara": "Arabic"
    },
    "currencies": {
      "DZD": {
        "name": "Algerian dinar",
        "symbol": "د.ج"
      }
    },
    "borders": ["TUN", "LBY", "NER", "ESH", "MRT", "MLI", "MAR"],
    "timezones": ["UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/dz.png",
      "svg": "https://flagcdn.com/dz.svg"
    }
  },
  {
    "name": {
      "common": "Andorra",
      "official": "Principality of Andorra"
    },
    "capital": ["Andorra la Vella"],
    "region": "Europe",
    "subregion": "Southern Europe",
    "population": 77265,
    "area": 468,
    "languages": {
      "cat": "Catalan"
    },
    "currencies": {
      "EUR": {
        "name": "Euro",
        "symbol": "€"
      }
    },
    "borders": ["FRA", "ESP"],
    "timezones": ["UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/ad.png",
      "svg": "https://flagcdn.com/ad.svg"
    }
  },
  {
    "name": {
      "common": "Angola",
      "official": "Republic of Angola"
    },
    "capital": ["Luanda"],
    "region": "Africa",
    "subregion": "Middle Africa",
    "population": 32866268,
    "area": 1246700,
    "languages": {
      "por": "Portuguese"
    },
    "currencies": {
      "AOA": {
        "name": "Angolan kwanza",
        "symbol": "Kz"
      }
    },
    "borders": ["COG", "COD", "ZMB", "NAM"],
    "timezones": ["UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/ao.png",
      "svg": "https://flagcdn.com/ao.svg"
    }
  },
  {
    "name": {
      "common": "Argentina",
      "official": "Argentine Republic"
    },
    "capital": ["Buenos Aires"],
    "region": "Americas",
    "subregion": "South America",
    "population": 45376763,
    "area": 2780400,
    "languages": {
      "spa": "Spanish"
    },
    "currencies": {
      "ARS": {
        "name": "Argentine peso",
        "symbol": "$"
      }
    },
    "borders": ["BOL", "BRA", "CHL", "PRY", "URY"],
    "timezones": ["UTC-03:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/ar.png",
      "svg": "https://flagcdn.com/ar.svg"
    }
  },
  {
    "name": {
      "common": "Armenia",
      "official": "Republic of Armenia"
    },
    "capital": ["Yerevan"],
    "region": "Asia",
    "subregion": "Western Asia",
    "population": 2963234,
    "area": 29743,
    "languages": {
      "hye": "Armenian"
    },
    "currencies": {
      "AMD": {
        "name": "Armenian dram",
        "symbol": "֏"
      }
    },
    "borders": ["AZE", "GEO", "IRN", "TUR"],
    "timezones": ["UTC+04:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/am.png",
      "svg": "https://flagcdn.com/am.svg"
    }
  },
  {
    "name": {
      "common": "Australia",
      "official": "Commonwealth of Australia"
    },
    "capital": ["Canberra"],
    "region": "Oceania",
    "subregion": "Australia and New Zealand",
    "population": 25687041,
    "area": 7692024,
    "languages": {
      "eng": "English"
    },
    "currencies": {
      "AUD": {
        "name": "Australian dollar",
        "symbol": "$"
      }
    },
    "borders": [],
    "timezones": ["UTC+05:00", "UTC+06:30", "UTC+07:00", "UTC+08:00", "UTC+09:30", "UTC+10:00", "UTC+10:30", "UTC+11:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/au.png",
      "svg": "https://flagcdn.com/au.svg"
    }
  },
  {
    "name": {
      "common": "Austria",
      "official": "Republic of Austria"
    },
    "capital": ["Vienna"],
    "region": "Europe",
    "subregion": "Central Europe",
    "population": 8917205,
    "area": 83871,
    "languages": {
      "de": "German"
    },
    "currencies": {
      "EUR": {
        "name": "Euro",
        "symbol": "€"
      }
    },
    "borders": ["CZE", "DEU", "HUN", "ITA", "LIE", "SVK", "SVN", "CHE"],
    "timezones": ["UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/at.png",
      "svg": "https://flagcdn.com/at.svg"
    }
  },
  {
    "name": {
      "common": "Azerbaijan",
      "official": "Republic of Azerbaijan"
    },
    "capital": ["Baku"],
    "region": "Asia",
    "subregion": "Western Asia",
    "population": 10110116,
    "area": 86600,
    "languages": {
      "aze": "Azerbaijani"
    },
    "currencies": {
      "AZN": {
        "name": "Azerbaijani manat",
        "symbol": "₼"
      }
    },
    "borders": ["ARM", "GEO", "IRN", "RUS", "TUR"],
    "timezones": ["UTC+04:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/az.png",
      "svg": "https://flagcdn.com/az.svg"
    }
  },
  {
    "name": {
      "common": "Bahamas",
      "official": "Commonwealth of the Bahamas"
    },
    "capital": ["Nassau"],
    "region": "Americas",
    "subregion": "Caribbean",
    "population": 393248,
    "area": 13943,
    "languages": {
      "eng": "English"
    },
    "currencies": {
      "BSD": {
        "name": "Bahamian dollar",
        "symbol": "$"
      },
      "USD": {
        "name": "United States dollar",
        "symbol": "$"
      }
    },
    "borders": [],
    "timezones": ["UTC-05:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/bs.png",
      "svg": "https://flagcdn.com/bs.svg"
    }
  },
  {
    "name": {
      "common": "Bahrain",
      "official": "Kingdom of Bahrain"
    },
    "capital": ["Manama"],
    "region": "Asia",
    "subregion": "Western Asia",
    "population": 1701583,
    "area": 765,
    "languages": {
      "ara": "Arabic"
    },
    "currencies": {
      "BHD": {
        "name": "Bahraini dinar",
        "symbol": ".د.ب"
      }
    },
    "borders": [],
    "timezones": ["UTC+03:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/bh.png",
      "svg": "https://flagcdn.com/bh.svg"
    }
  },
  {
    "name": {
      "common": "Bangladesh",
      "official": "People's Republic of Bangladesh"
    },
    "capital": ["Dhaka"],
    "region": "Asia",
    "subregion": "Southern Asia",
    "population": 164689383,
    "area": 147570,
    "languages": {
      "ben": "Bengali"
    },
    "currencies": {
      "BDT": {
        "name": "Bangladeshi taka",
        "symbol": "৳"
      }
    },
    "borders": ["MMR", "IND"],
    "timezones": ["UTC+06:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/bd.png",
      "svg": "https://flagcdn.com/bd.svg"
    }
  },
  {
    "name": {
      "common": "Barbados",
      "official": "Barbados"
    },
    "capital": ["Bridgetown"],
    "region": "Americas",
    "subregion": "Caribbean",
    "population": 287371,
    "area": 430,
    "languages": {
      "eng": "English"
    },
    "currencies": {
      "BBD": {
        "name": "Barbadian dollar",
        "symbol": "$"
      }
    },
    "borders": [],
    "timezones": ["UTC-04:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/bb.png",
      "svg": "https://flagcdn.com/bb.svg"
    }
  },
  {
    "name": {
      "common": "Belarus",
      "official": "Republic of Belarus"
    },
    "capital": ["Minsk"],
    "region": "Europe",
    "subregion": "Eastern Europe",
    "population": 9398861,
    "area": 207600,
    "languages": {
      "bel": "Belarusian",
      "rus": "Russian"
    },
    "currencies": {
      "BYN": {
        "name": "Belarusian ruble",
        "symbol": "Br"
      }
    },
    "borders": ["LVA", "LTU", "POL", "RUS", "UKR"],
    "timezones": ["UTC+03:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/by.png",
      "svg": "https://flagcdn.com/by.svg"
    }
  },
  {
    "name": {
      "common": "Belgium",
      "official": "Kingdom of Belgium"
    },
    "capital": ["Brussels"],
    "region": "Europe",
    "subregion": "Western Europe",
    "population": 11555997,
    "area": 30528,
    "languages": {
      "deu": "German",
      "fra": "French",
      "nld": "Dutch"
    },
    "currencies": {
      "EUR": {
        "name": "Euro",
        "symbol": "€"
      }
    },
    "borders": ["FRA", "DEU", "LUX", "NLD"],
    "timezones": ["UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/be.png",
      "svg": "https://flagcdn.com/be.svg"
    }
  },
  {
    "name": {
      "common": "Belize",
      "official": "Belize"
    },
    "capital": ["Belmopan"],
    "region": "Americas",
    "subregion": "Central America",
    "population": 397621,
    "area": 22966,
    "languages": {
      "bzd": "Belize Creole",
      "eng": "English",
      "spa": "Spanish"
    },
    "currencies": {
      "BZD": {
        "name": "Belize dollar",
        "symbol": "$"
      }
    },
    "borders": ["GTM", "MEX"],
    "timezones": ["UTC-06:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/bz.png",
      "svg": "https://flagcdn.com/bz.svg"
    }
  },
  {
    "name": {
      "common": "Benin",
      "official": "Republic of Benin"
    },
    "capital": ["Porto-Novo"],
    "region": "Africa",
    "subregion": "Western Africa",
    "population": 12123198,
    "area": 112622,
    "languages": {
      "fra": "French"
    },
    "currencies": {
      "XOF": {
        "name": "West African CFA franc",
        "symbol": "Fr"
      }
    },
    "borders": ["BFA", "NER", "NGA", "TGO"],
    "timezones": ["UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/bj.png",
      "svg": "https://flagcdn.com/bj.svg"
    }
  },
  {
    "name": {
      "common": "Bhutan",
      "official": "Kingdom of Bhutan"
    },
    "capital": ["Thimphu"],
    "region": "Asia",
    "subregion": "Southern Asia",
    "population": 771612,
    "area": 38394,
    "languages": {
      "dzo": "Dzongkha"
    },
    "currencies": {
      "BTN": {
        "name": "Bhutanese ngultrum",
        "symbol": "Nu."
      },
      "INR": {
        "name": "Indian rupee",
        "symbol": "₹"
      }
    },
    "borders": ["CHN", "IND"],
    "timezones": ["UTC+06:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/bt.png",
      "svg": "https://flagcdn.com/bt.svg"
    }
  },
  {
    "name": {
      "common": "Bolivia",
      "official": "Plurinational State of Bolivia"
    },
    "capital": ["Sucre"],
    "region": "Americas",
    "subregion": "South America",
    "population": 11673029,
    "area": 1098581,
    "languages": {
      "aym": "Aymara",
      "grn": "Guaraní",
      "que": "Quechua",
      "spa": "Spanish"
    },
    "currencies": {
      "BOB": {
        "name": "Bolivian boliviano",
        "symbol": "Bs."
      }
    },
    "borders": ["ARG", "BRA", "CHL", "PRY", "PER"],
    "timezones": ["UTC-04:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/bo.png",
      "svg": "https://flagcdn.com/bo.svg"
    }
  },
  {
    "name": {
      "common": "Brazil",
      "official": "Federative Republic of Brazil"
    },
    "capital": ["Brasília"],
    "region": "Americas",
    "subregion": "South America",
    "population": 215313498,
    "area": 8515767,
    "languages": {
      "por": "Portuguese"
    },
    "currencies": {
      "BRL": {
        "name": "Brazilian real",
        "symbol": "R$"
      }
    },
    "borders": ["ARG", "BOL", "COL", "GUF", "GUY", "PRY", "PER", "SUR", "URY", "VEN"],
    "timezones": ["UTC-05:00", "UTC-04:00", "UTC-03:00", "UTC-02:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/br.png",
      "svg": "https://flagcdn.com/br.svg"
    }
  },
  {
    "name": {
      "common": "Brunei",
      "official": "Nation of Brunei, Abode of Peace"
    },
    "capital": ["Bandar Seri Begawan"],
    "region": "Asia",
    "subregion": "South-Eastern Asia",
    "population": 437483,
    "area": 5765,
    "languages": {
      "msa": "Malay"
    },
    "currencies": {
      "BND": {
        "name": "Brunei dollar",
        "symbol": "$"
      },
      "SGD": {
        "name": "Singapore dollar",
        "symbol": "$"
      }
    },
    "borders": ["MYS"],
    "timezones": ["UTC+08:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/bn.png",
      "svg": "https://flagcdn.com/bn.svg"
    }
  },
  {
    "name": {
      "common": "Bulgaria",
      "official": "Republic of Bulgaria"
    },
    "capital": ["Sofia"],
    "region": "Europe",
    "subregion": "Southeast Europe",
    "population": 6927288,
    "area": 110879,
    "languages": {
      "bul": "Bulgarian"
    },
    "currencies": {
      "BGN": {
        "name": "Bulgarian lev",
        "symbol": "лв"
      }
    },
    "borders": ["GRC", "MKD", "ROU", "SRB", "TUR"],
    "timezones": ["UTC+02:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/bg.png",
      "svg": "https://flagcdn.com/bg.svg"
    }
  },
  {
    "name": {
      "common": "Burkina Faso",
      "official": "Burkina Faso"
    },
    "capital": ["Ouagadougou"],
    "region": "Africa",
    "subregion": "Western Africa",
    "population": 20903278,
    "area": 272967,
    "languages": {
      "fra": "French"
    },
    "currencies": {
      "XOF": {
        "name": "West African CFA franc",
        "symbol": "Fr"
      }
    },
    "borders": ["BEN", "CIV", "GHA", "MLI", "NER", "TGO"],
    "timezones": ["UTC"],
    "flags": {
      "png": "https://flagcdn.com/w320/bf.png",
      "svg": "https://flagcdn.com/bf.svg"
    }
  },
  {
    "name": {
      "common": "Burundi",
      "official": "Republic of Burundi"
    },
    "capital": ["Gitega"],
    "region": "Africa",
    "subregion": "Eastern Africa",
    "population": 11890781,
    "area": 27834,
    "languages": {
      "fra": "French",
      "run": "Kirundi"
    },
    "currencies": {
      "BIF": {
        "name": "Burundian franc",
        "symbol": "Fr"
      }
    },
    "borders": ["COD", "RWA", "TZA"],
    "timezones": ["UTC+02:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/bi.png",
      "svg": "https://flagcdn.com/bi.svg"
    }
  },
  {
    "name": {
      "common": "Cambodia",
      "official": "Kingdom of Cambodia"
    },
    "capital": ["Phnom Penh"],
    "region": "Asia",
    "subregion": "South-Eastern Asia",
    "population": 16718971,
    "area": 181035,
    "languages": {
      "khm": "Khmer"
    },
    "currencies": {
      "KHR": {
        "name": "Cambodian riel",
        "symbol": "៛"
      },
      "USD": {
        "name": "United States dollar",
        "symbol": "$"
      }
    },
    "borders": ["LAO", "THA", "VNM"],
    "timezones": ["UTC+07:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/kh.png",
      "svg": "https://flagcdn.com/kh.svg"
    }
  },
  {
    "name": {
      "common": "Cameroon",
      "official": "Republic of Cameroon"
    },
    "capital": ["Yaoundé"],
    "region": "Africa",
    "subregion": "Middle Africa",
    "population": 26545864,
    "area": 475442,
    "languages": {
      "eng": "English",
      "fra": "French"
    },
    "currencies": {
      "XAF": {
        "name": "Central African CFA franc",
        "symbol": "Fr"
      }
    },
    "borders": ["CAF", "TCD", "COG", "GNQ", "GAB", "NGA"],
    "timezones": ["UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/cm.png",
      "svg": "https://flagcdn.com/cm.svg"
    }
  },
  {
    "name": {
      "common": "Canada",
      "official": "Canada"
    },
    "capital": ["Ottawa"],
    "region": "Americas",
    "subregion": "Northern America",
    "population": 38005238,
    "area": 9984670,
    "languages": {
      "eng": "English",
      "fra": "French"
    },
    "currencies": {
      "CAD": {
        "name": "Canadian dollar",
        "symbol": "$"
      }
    },
    "borders": ["USA"],
    "timezones": ["UTC-08:00", "UTC-07:00", "UTC-06:00", "UTC-05:00", "UTC-04:00", "UTC-03:30"],
    "flags": {
      "png": "https://flagcdn.com/w320/ca.png",
      "svg": "https://flagcdn.com/ca.svg"
    }
  },
  {
    "name": {
      "common": "Cape Verde",
      "official": "Republic of Cabo Verde"
    },
    "capital": ["Praia"],
    "region": "Africa",
    "subregion": "Western Africa",
    "population": 555988,
    "area": 4033,
    "languages": {
      "por": "Portuguese"
    },
    "currencies": {
      "CVE": {
        "name": "Cape Verdean escudo",
        "symbol": "Esc"
      }
    },
    "borders": [],
    "timezones": ["UTC-01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/cv.png",
      "svg": "https://flagcdn.com/cv.svg"
    }
  },
  {
    "name": {
      "common": "Central African Republic",
      "official": "Central African Republic"
    },
    "capital": ["Bangui"],
    "region": "Africa",
    "subregion": "Middle Africa",
    "population": 4829764,
    "area": 622984,
    "languages": {
      "fra": "French",
      "sag": "Sango"
    },
    "currencies": {
      "XAF": {
        "name": "Central African CFA franc",
        "symbol": "Fr"
      }
    },
    "borders": ["CMR", "TCD", "COD", "COG", "SSD", "SDN"],
    "timezones": ["UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/cf.png",
      "svg": "https://flagcdn.com/cf.svg"
    }
  },
  {
    "name": {
      "common": "Chad",
      "official": "Republic of Chad"
    },
    "capital": ["N'Djamena"],
    "region": "Africa",
    "subregion": "Middle Africa",
    "population": 16425859,
    "area": 1284000,
    "languages": {
      "ara": "Arabic",
      "fra": "French"
    },
    "currencies": {
      "XAF": {
        "name": "Central African CFA franc",
        "symbol": "Fr"
      }
    },
    "borders": ["CMR", "CAF", "LBY", "NER", "NGA", "SDN"],
    "timezones": ["UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/td.png",
      "svg": "https://flagcdn.com/td.svg"
    }
  },
  {
    "name": {
      "common": "Chile",
      "official": "Republic of Chile"
    },
    "capital": ["Santiago"],
    "region": "Americas",
    "subregion": "South America",
    "population": 19116209,
    "area": 756102,
    "languages": {
      "spa": "Spanish"
    },
    "currencies": {
      "CLP": {
        "name": "Chilean peso",
        "symbol": "$"
      }
    },
    "borders": ["ARG", "BOL", "PER"],
    "timezones": ["UTC-06:00", "UTC-04:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/cl.png",
      "svg": "https://flagcdn.com/cl.svg"
    }
  },
  {
    "name": {
      "common": "China",
      "official": "People's Republic of China"
    },
    "capital": ["Beijing"],
    "region": "Asia",
    "subregion": "Eastern Asia",
    "population": 1402112000,
    "area": 9596961,
    "languages": {
      "zho": "Chinese"
    },
    "currencies": {
      "CNY": {
        "name": "Chinese yuan",
        "symbol": "¥"
      }
    },
    "borders": ["AFG", "BTN", "MMR", "HKG", "IND", "KAZ", "PRK", "KGZ", "LAO", "MAC", "MNG", "PAK", "RUS", "TJK", "VNM"],
    "timezones": ["UTC+08:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/cn.png",
      "svg": "https://flagcdn.com/cn.svg"
    }
  },
  {
    "name": {
      "common": "Colombia",
      "official": "Republic of Colombia"
    },
    "capital": ["Bogotá"],
    "region": "Americas",
    "subregion": "South America",
    "population": 50882884,
    "area": 1141748,
    "languages": {
      "spa": "Spanish"
    },
    "currencies": {
      "COP": {
        "name": "Colombian peso",
        "symbol": "$"
      }
    },
    "borders": ["BRA", "ECU", "PAN", "PER", "VEN"],
    "timezones": ["UTC-05:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/co.png",
      "svg": "https://flagcdn.com/co.svg"
    }
  },
  {
    "name": {
      "common": "Comoros",
      "official": "Union of the Comoros"
    },
    "capital": ["Moroni"],
    "region": "Africa",
    "subregion": "Eastern Africa",
    "population": 869595,
    "area": 2235,
    "languages": {
      "ara": "Arabic",
      "fra": "French",
      "zdj": "Comorian"
    },
    "currencies": {
      "KMF": {
        "name": "Comorian franc",
        "symbol": "Fr"
      }
    },
    "borders": [],
    "timezones": ["UTC+03:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/km.png",
      "svg": "https://flagcdn.com/km.svg"
    }
  },
  {
    "name": {
      "common": "Congo",
      "official": "Republic of the Congo"
    },
    "capital": ["Brazzaville"],
    "region": "Africa",
    "subregion": "Middle Africa",
    "population": 5657000,
    "area": 342000,
    "languages": {
      "fra": "French",
      "kon": "Kikongo",
      "lin": "Lingala"
    },
    "currencies": {
      "XAF": {
        "name": "Central African CFA franc",
        "symbol": "Fr"
      }
    },
    "borders": ["AGO", "CMR", "CAF", "COD", "GAB"],
    "timezones": ["UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/cg.png",
      "svg": "https://flagcdn.com/cg.svg"
    }
  },
  {
    "name": {
      "common": "DR Congo",
      "official": "Democratic Republic of the Congo"
    },
    "capital": ["Kinshasa"],
    "region": "Africa",
    "subregion": "Middle Africa",
    "population": 108407721,
    "area": 2344858,
    "languages": {
      "fra": "French",
      "kon": "Kikongo",
      "lin": "Lingala",
      "lua": "Tshiluba",
      "swa": "Swahili"
    },
    "currencies": {
      "CDF": {
        "name": "Congolese franc",
        "symbol": "FC"
      }
    },
    "borders": ["AGO", "BDI", "CAF", "COG", "RWA", "SSD", "TZA", "UGA", "ZMB"],
    "timezones": ["UTC+01:00", "UTC+02:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/cd.png",
      "svg": "https://flagcdn.com/cd.svg"
    }
  },
  {
    "name": {
      "common": "Costa Rica",
      "official": "Republic of Costa Rica"
    },
    "capital": ["San José"],
    "region": "Americas",
    "subregion": "Central America",
    "population": 5094114,
    "area": 51100,
    "languages": {
      "spa": "Spanish"
    },
    "currencies": {
      "CRC": {
        "name": "Costa Rican colón",
        "symbol": "₡"
      }
    },
    "borders": ["NIC", "PAN"],
    "timezones": ["UTC-06:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/cr.png",
      "svg": "https://flagcdn.com/cr.svg"
    }
  },
  {
    "name": {
      "common": "Croatia",
      "official": "Republic of Croatia"
    },
    "capital": ["Zagreb"],
    "region": "Europe",
    "subregion": "Southeast Europe",
    "population": 4047200,
    "area": 56594,
    "languages": {
      "hrv": "Croatian"
    },
    "currencies": {
      "EUR": {
        "name": "Euro",
        "symbol": "€"
      }
    },
    "borders": ["BIH", "HUN", "MNE", "SRB", "SVN"],
    "timezones": ["UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/hr.png",
      "svg": "https://flagcdn.com/hr.svg"
    }
  },
  {
    "name": {
      "common": "Cuba",
      "official": "Republic of Cuba"
    },
    "capital": ["Havana"],
    "region": "Americas",
    "subregion": "Caribbean",
    "population": 11326616,
    "area": 109884,
    "languages": {
      "spa": "Spanish"
    },
    "currencies": {
      "CUP": {
        "name": "Cuban peso",
        "symbol": "$"
      }
    },
    "borders": [],
    "timezones": ["UTC-05:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/cu.png",
      "svg": "https://flagcdn.com/cu.svg"
    }
  },
  {
    "name": {
      "common": "Cyprus",
      "official": "Republic of Cyprus"
    },
    "capital": ["Nicosia"],
    "region": "Europe",
    "subregion": "Southern Europe",
    "population": 1207361,
    "area": 9251,
    "languages": {
      "ell": "Greek",
      "tur": "Turkish"
    },
    "currencies": {
      "EUR": {
        "name": "Euro",
        "symbol": "€"
      }
    },
    "borders": [],
    "timezones": ["UTC+02:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/cy.png",
      "svg": "https://flagcdn.com/cy.svg"
    }
  },
  {
    "name": {
      "common": "Czechia",
      "official": "Czech Republic"
    },
    "capital": ["Prague"],
    "region": "Europe",
    "subregion": "Central Europe",
    "population": 10698896,
    "area": 78867,
    "languages": {
      "ces": "Czech"
    },
    "currencies": {
      "CZK": {
        "name": "Czech koruna",
        "symbol": "Kč"
      }
    },
    "borders": ["AUT", "DEU", "POL", "SVK"],
    "timezones": ["UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/cz.png",
      "svg": "https://flagcdn.com/cz.svg"
    }
  },
  {
    "name": {
      "common": "Denmark",
      "official": "Kingdom of Denmark"
    },
    "capital": ["Copenhagen"],
    "region": "Europe",
    "subregion": "Northern Europe",
    "population": 5831404,
    "area": 43094,
    "languages": {
      "dan": "Danish"
    },
    "currencies": {
      "DKK": {
        "name": "Danish krone",
        "symbol": "kr"
      }
    },
    "borders": ["DEU"],
    "timezones": ["UTC-04:00", "UTC-03:00", "UTC-01:00", "UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/dk.png",
      "svg": "https://flagcdn.com/dk.svg"
    }
  },
  {
    "name": {
      "common": "Djibouti",
      "official": "Republic of Djibouti"
    },
    "capital": ["Djibouti"],
    "region": "Africa",
    "subregion": "Eastern Africa",
    "population": 988002,
    "area": 23200,
    "languages": {
      "ara": "Arabic",
      "fra": "French"
    },
    "currencies": {
      "DJF": {
        "name": "Djiboutian franc",
        "symbol": "Fr"
      }
    },
    "borders": ["ERI", "ETH", "SOM"],
    "timezones": ["UTC+03:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/dj.png",
      "svg": "https://flagcdn.com/dj.svg"
    }
  },
  {
    "name": {
      "common": "Dominica",
      "official": "Commonwealth of Dominica"
    },
    "capital": ["Roseau"],
    "region": "Americas",
    "subregion": "Caribbean",
    "population": 71991,
    "area": 751,
    "languages": {
      "eng": "English"
    },
    "currencies": {
      "XCD": {
        "name": "Eastern Caribbean dollar",
        "symbol": "$"
      }
    },
    "borders": [],
    "timezones": ["UTC-04:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/dm.png",
      "svg": "https://flagcdn.com/dm.svg"
    }
  },
  {
    "name": {
      "common": "Dominican Republic",
      "official": "Dominican Republic"
    },
    "capital": ["Santo Domingo"],
    "region": "Americas",
    "subregion": "Caribbean",
    "population": 10847904,
    "area": 48671,
    "languages": {
      "spa": "Spanish"
    },
    "currencies": {
      "DOP": {
        "name": "Dominican peso",
        "symbol": "$"
      }
    },
    "borders": ["HTI"],
    "timezones": ["UTC-04:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/do.png",
      "svg": "https://flagcdn.com/do.svg"
    }
  },
  {
    "name": {
      "common": "Ecuador",
      "official": "Republic of Ecuador"
    },
    "capital": ["Quito"],
    "region": "Americas",
    "subregion": "South America",
    "population": 17643060,
    "area": 276841,
    "languages": {
      "spa": "Spanish"
    },
    "currencies": {
      "USD": {
        "name": "United States dollar",
        "symbol": "$"
      }
    },
    "borders": ["COL", "PER"],
    "timezones": ["UTC-06:00", "UTC-05:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/ec.png",
      "svg": "https://flagcdn.com/ec.svg"
    }
  },
  {
    "name": {
      "common": "Egypt",
      "official": "Arab Republic of Egypt"
    },
    "capital": ["Cairo"],
    "region": "Africa",
    "subregion": "Northern Africa",
    "population": 102334403,
    "area": 1001449,
    "languages": {
      "ara": "Arabic"
    },
    "currencies": {
      "EGP": {
        "name": "Egyptian pound",
        "symbol": "£"
      }
    },
    "borders": ["ISR", "LBY", "PSE", "SDN"],
    "timezones": ["UTC+02:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/eg.png",
      "svg": "https://flagcdn.com/eg.svg"
    }
  },
  {
    "name": {
      "common": "El Salvador",
      "official": "Republic of El Salvador"
    },
    "capital": ["San Salvador"],
    "region": "Americas",
    "subregion": "Central America",
    "population": 6486201,
    "area": 21041,
    "languages": {
      "spa": "Spanish"
    },
    "currencies": {
      "USD": {
        "name": "United States dollar",
        "symbol": "$"
      }
    },
    "borders": ["GTM", "HND"],
    "timezones": ["UTC-06:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/sv.png",
      "svg": "https://flagcdn.com/sv.svg"
    }
  },
  {
    "name": {
      "common": "Equatorial Guinea",
      "official": "Republic of Equatorial Guinea"
    },
    "capital": ["Malabo"],
    "region": "Africa",
    "subregion": "Middle Africa",
    "population": 1402985,
    "area": 28051,
    "languages": {
      "fra": "French",
      "por": "Portuguese",
      "spa": "Spanish"
    },
    "currencies": {
      "XAF": {
        "name": "Central African CFA franc",
        "symbol": "Fr"
      }
    },
    "borders": ["CMR", "GAB"],
    "timezones": ["UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/gq.png",
      "svg": "https://flagcdn.com/gq.svg"
    }
  },
  {
    "name": {
      "common": "Eritrea",
      "official": "State of Eritrea"
    },
    "capital": ["Asmara"],
    "region": "Africa",
    "subregion": "Eastern Africa",
    "population": 5352000,
    "area": 117600,
    "languages": {
      "ara": "Arabic",
      "eng": "English",
      "tir": "Tigrinya"
    },
    "currencies": {
      "ERN": {
        "name": "Eritrean nakfa",
        "symbol": "Nfk"
      }
    },
    "borders": ["DJI", "ETH", "SDN"],
    "timezones": ["UTC+03:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/er.png",
      "svg": "https://flagcdn.com/er.svg"
    }
  },
  {
    "name": {
      "common": "Estonia",
      "official": "Republic of Estonia"
    },
    "capital": ["Tallinn"],
    "region": "Europe",
    "subregion": "Northern Europe",
    "population": 1331057,
    "area": 45227,
    "languages": {
      "est": "Estonian"
    },
    "currencies": {
      "EUR": {
        "name": "Euro",
        "symbol": "€"
      }
    },
    "borders": ["LVA", "RUS"],
    "timezones": ["UTC+02:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/ee.png",
      "svg": "https://flagcdn.com/ee.svg"
    }
  },
  {
    "name": {
      "common": "Eswatini",
      "official": "Kingdom of Eswatini"
    },
    "capital": ["Mbabane"],
    "region": "Africa",
    "subregion": "Southern Africa",
    "population": 1160164,
    "area": 17364,
    "languages": {
      "eng": "English",
      "ssw": "Swazi"
    },
    "currencies": {
      "SZL": {
        "name": "Swazi lilangeni",
        "symbol": "L"
      },
      "ZAR": {
        "name": "South African rand",
        "symbol": "R"
      }
    },
    "borders": ["MOZ", "ZAF"],
    "timezones": ["UTC+02:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/sz.png",
      "svg": "https://flagcdn.com/sz.svg"
    }
  },
  {
    "name": {
      "common": "Ethiopia",
      "official": "Federal Democratic Republic of Ethiopia"
    },
    "capital": ["Addis Ababa"],
    "region": "Africa",
    "subregion": "Eastern Africa",
    "population": 114963583,
    "area": 1104300,
    "languages": {
      "amh": "Amharic"
    },
    "currencies": {
      "ETB": {
        "name": "Ethiopian birr",
        "symbol": "Br"
      }
    },
    "borders": ["DJI", "ERI", "KEN", "SOM", "SSD", "SDN"],
    "timezones": ["UTC+03:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/et.png",
      "svg": "https://flagcdn.com/et.svg"
    }
  },
  {
    "name": {
      "common": "Fiji",
      "official": "Republic of Fiji"
    },
    "capital": ["Suva"],
    "region": "Oceania",
    "subregion": "Melanesia",
    "population": 896444,
    "area": 18272,
    "languages": {
      "eng": "English",
      "fij": "Fijian",
      "hif": "Fiji Hindi"
    },
    "currencies": {
      "FJD": {
        "name": "Fijian dollar",
        "symbol": "$"
      }
    },
    "borders": [],
    "timezones": ["UTC+12:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/fj.png",
      "svg": "https://flagcdn.com/fj.svg"
    }
  },
  {
    "name": {
      "common": "Finland",
      "official": "Republic of Finland"
    },
    "capital": ["Helsinki"],
    "region": "Europe",
    "subregion": "Northern Europe",
    "population": 5530719,
    "area": 338424,
    "languages": {
      "fin": "Finnish",
      "swe": "Swedish"
    },
    "currencies": {
      "EUR": {
        "name": "Euro",
        "symbol": "€"
      }
    },
    "borders": ["NOR", "SWE", "RUS"],
    "timezones": ["UTC+02:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/fi.png",
      "svg": "https://flagcdn.com/fi.svg"
    }
  },
  {
    "name": {
      "common": "France",
      "official": "French Republic"
    },
    "capital": ["Paris"],
    "region": "Europe",
    "subregion": "Western Europe",
    "population": 67391582,
    "area": 551695,
    "languages": {
      "fra": "French"
    },
    "currencies": {
      "EUR": {
        "name": "Euro",
        "symbol": "€"
      }
    },
    "borders": ["AND", "BEL", "DEU", "ITA", "LUX", "MCO", "ESP", "CHE"],
    "timezones": ["UTC-10:00", "UTC-09:30", "UTC-09:00", "UTC-08:00", "UTC-04:00", "UTC-03:00", "UTC+01:00", "UTC+02:00", "UTC+03:00", "UTC+04:00", "UTC+05:00", "UTC+11:00", "UTC+12:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/fr.png",
      "svg": "https://flagcdn.com/fr.svg"
    }
  },
  {
    "name": {
      "common": "Gabon",
      "official": "Gabonese Republic"
    },
    "capital": ["Libreville"],
    "region": "Africa",
    "subregion": "Middle Africa",
    "population": 2225728,
    "area": 267668,
    "languages": {
      "fra": "French"
    },
    "currencies": {
      "XAF": {
        "name": "Central African CFA franc",
        "symbol": "Fr"
      }
    },
    "borders": ["CMR", "COG", "GNQ"],
    "timezones": ["UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/ga.png",
      "svg": "https://flagcdn.com/ga.svg"
    }
  },
  {
    "name": {
      "common": "Gambia",
      "official": "Republic of the Gambia"
    },
    "capital": ["Banjul"],
    "region": "Africa",
    "subregion": "Western Africa",
    "population": 2416664,
    "area": 10689,
    "languages": {
      "eng": "English"
    },
    "currencies": {
      "GMD": {
        "name": "Gambian dalasi",
        "symbol": "D"
      }
    },
    "borders": ["SEN"],
    "timezones": ["UTC"],
    "flags": {
      "png": "https://flagcdn.com/w320/gm.png",
      "svg": "https://flagcdn.com/gm.svg"
    }
  },
  {
    "name": {
      "common": "Georgia",
      "official": "Georgia"
    },
    "capital": ["Tbilisi"],
    "region": "Asia",
    "subregion": "Western Asia",
    "population": 3714000,
    "area": 69700,
    "languages": {
      "kat": "Georgian"
    },
    "currencies": {
      "GEL": {
        "name": "lari",
        "symbol": "₾"
      }
    },
    "borders": ["ARM", "AZE", "RUS", "TUR"],
    "timezones": ["UTC+04:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/ge.png",
      "svg": "https://flagcdn.com/ge.svg"
    }
  },
  {
    "name": {
      "common": "Germany",
      "official": "Federal Republic of Germany"
    },
    "capital": ["Berlin"],
    "region": "Europe",
    "subregion": "Central Europe",
    "population": 83240525,
    "area": 357114,
    "languages": {
      "deu": "German"
    },
    "currencies": {
      "EUR": {
        "name": "Euro",
        "symbol": "€"
      }
    },
    "borders": ["AUT", "BEL", "CZE", "DNK", "FRA", "LUX", "NLD", "POL", "CHE"],
    "timezones": ["UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/de.png",
      "svg": "https://flagcdn.com/de.svg"
    }
  },
  {
    "name": {
      "common": "Ghana",
      "official": "Republic of Ghana"
    },
    "capital": ["Accra"],
    "region": "Africa",
    "subregion": "Western Africa",
    "population": 31072945,
    "area": 238533,
    "languages": {
      "eng": "English"
    },
    "currencies": {
      "GHS": {
        "name": "Ghanaian cedi",
        "symbol": "₵"
      }
    },
    "borders": ["BFA", "CIV", "TGO"],
    "timezones": ["UTC"],
    "flags": {
      "png": "https://flagcdn.com/w320/gh.png",
      "svg": "https://flagcdn.com/gh.svg"
    }
  },
  {
    "name": {
      "common": "Greece",
      "official": "Hellenic Republic"
    },
    "capital": ["Athens"],
    "region": "Europe",
    "subregion": "Southeast Europe",
    "population": 10715549,
    "area": 131957,
    "languages": {
      "ell": "Greek"
    },
    "currencies": {
      "EUR": {
        "name": "Euro",
        "symbol": "€"
      }
    },
    "borders": ["ALB", "BGR", "TUR", "MKD"],
    "timezones": ["UTC+02:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/gr.png",
      "svg": "https://flagcdn.com/gr.svg"
    }
  },
  {
    "name": {
      "common": "Grenada",
      "official": "Grenada"
    },
    "capital": ["St. George's"],
    "region": "Americas",
    "subregion": "Caribbean",
    "population": 112519,
    "area": 344,
    "languages": {
      "eng": "English"
    },
    "currencies": {
      "XCD": {
        "name": "Eastern Caribbean dollar",
        "symbol": "$"
      }
    },
    "borders": [],
    "timezones": ["UTC-04:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/gd.png",
      "svg": "https://flagcdn.com/gd.svg"
    }
  },
  {
    "name": {
      "common": "Guatemala",
      "official": "Republic of Guatemala"
    },
    "capital": ["Guatemala City"],
    "region": "Americas",
    "subregion": "Central America",
    "population": 16858333,
    "area": 108889,
    "languages": {
      "spa": "Spanish"
    },
    "currencies": {
      "GTQ": {
        "name": "Guatemalan quetzal",
        "symbol": "Q"
      }
    },
    "borders": ["BLZ", "SLV", "HND", "MEX"],
    "timezones": ["UTC-06:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/gt.png",
      "svg": "https://flagcdn.com/gt.svg"
    }
  },
  {
    "name": {
      "common": "Guinea",
      "official": "Republic of Guinea"
    },
    "capital": ["Conakry"],
    "region": "Africa",
    "subregion": "Western Africa",
    "population": 13132792,
    "area": 245857,
    "languages": {
      "fra": "French"
    },
    "currencies": {
      "GNF": {
        "name": "Guinean franc",
        "symbol": "Fr"
      }
    },
    "borders": ["CIV", "GNB", "LBR", "MLI", "SEN", "SLE"],
    "timezones": ["UTC"],
    "flags": {
      "png": "https://flagcdn.com/w320/gn.png",
      "svg": "https://flagcdn.com/gn.svg"
    }
  },
  {
    "name": {
      "common": "Guinea-Bissau",
      "official": "Republic of Guinea-Bissau"
    },
    "capital": ["Bissau"],
    "region": "Africa",
    "subregion": "Western Africa",
    "population": 1967998,
    "area": 36125,
    "languages": {
      "por": "Portuguese"
    },
    "currencies": {
      "XOF": {
        "name": "West African CFA franc",
        "symbol": "Fr"
      }
    },
    "borders": ["GIN", "SEN"],
    "timezones": ["UTC"],
    "flags": {
      "png": "https://flagcdn.com/w320/gw.png",
      "svg": "https://flagcdn.com/gw.svg"
    }
  },
  {
    "name": {
      "common": "Guyana",
      "official": "Co-operative Republic of Guyana"
    },
    "capital": ["Georgetown"],
    "region": "Americas",
    "subregion": "South America",
    "population": 786559,
    "area": 214969,
    "languages": {
      "eng": "English"
    },
    "currencies": {
      "GYD": {
        "name": "Guyanese dollar",
        "symbol": "$"
      }
    },
    "borders": ["BRA", "SUR", "VEN"],
    "timezones": ["UTC-04:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/gy.png",
      "svg": "https://flagcdn.com/gy.svg"
    }
  },
  {
    "name": {
      "common": "Haiti",
      "official": "Republic of Haiti"
    },
    "capital": ["Port-au-Prince"],
    "region": "Americas",
    "subregion": "Caribbean",
    "population": 11402533,
    "area": 27750,
    "languages": {
      "fra": "French",
      "hat": "Haitian Creole"
    },
    "currencies": {
      "HTG": {
        "name": "Haitian gourde",
        "symbol": "G"
      }
    },
    "borders": ["DOM"],
    "timezones": ["UTC-05:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/ht.png",
      "svg": "https://flagcdn.com/ht.svg"
    }
  },
  {
    "name": {
      "common": "Honduras",
      "official": "Republic of Honduras"
    },
    "capital": ["Tegucigalpa"],
    "region": "Americas",
    "subregion": "Central America",
    "population": 9904608,
    "area": 112492,
    "languages": {
      "spa": "Spanish"
    },
    "currencies": {
      "HNL": {
        "name": "Honduran lempira",
        "symbol": "L"
      }
    },
    "borders": ["BLZ", "SLV", "GTM", "NIC"],
    "timezones": ["UTC-06:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/hn.png",
      "svg": "https://flagcdn.com/hn.svg"
    }
  },
  {
    "name": {
      "common": "Hungary",
      "official": "Hungary"
    },
    "capital": ["Budapest"],
    "region": "Europe",
    "subregion": "Central Europe",
    "population": 9749763,
    "area": 93028,
    "languages": {
      "hun": "Hungarian"
    },
    "currencies": {
      "HUF": {
        "name": "Hungarian forint",
        "symbol": "Ft"
      }
    },
    "borders": ["AUT", "HRV", "ROU", "SRB", "SVK", "SVN", "UKR"],
    "timezones": ["UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/hu.png",
      "svg": "https://flagcdn.com/hu.svg"
    }
  },
  {
    "name": {
      "common": "Iceland",
      "official": "Iceland"
    },
    "capital": ["Reykjavik"],
    "region": "Europe",
    "subregion": "Northern Europe",
    "population": 366425,
    "area": 103000,
    "languages": {
      "isl": "Icelandic"
    },
    "currencies": {
      "ISK": {
        "name": "Icelandic króna",
        "symbol": "kr"
      }
    },
    "borders": [],
    "timezones": ["UTC"],
    "flags": {
      "png": "https://flagcdn.com/w320/is.png",
      "svg": "https://flagcdn.com/is.svg"
    }
  },
  {
    "name": {
      "common": "India",
      "official": "Republic of India"
    },
    "capital": ["New Delhi"],
    "region": "Asia",
    "subregion": "Southern Asia",
    "population": 1380004385,
    "area": 3287263,
    "languages": {
      "eng": "English",
      "hin": "Hindi",
      "tam": "Tamil"
    },
    "currencies": {
      "INR": {
        "name": "Indian rupee",
        "symbol": "₹"
      }
    },
    "borders": ["AFG", "BGD", "BTN", "MMR", "CHN", "NPL", "PAK"],
    "timezones": ["UTC+05:30"],
    "flags": {
      "png": "https://flagcdn.com/w320/in.png",
      "svg": "https://flagcdn.com/in.svg"
    }
  },
  {
    "name": {
      "common": "Indonesia",
      "official": "Republic of Indonesia"
    },
    "capital": ["Jakarta"],
    "region": "Asia",
    "subregion": "South-Eastern Asia",
    "population": 273523621,
    "area": 1904569,
    "languages": {
      "ind": "Indonesian"
    },
    "currencies": {
      "IDR": {
        "name": "Indonesian rupiah",
        "symbol": "Rp"
      }
    },
    "borders": ["TLS", "MYS", "PNG"],
    "timezones": ["UTC+07:00", "UTC+08:00", "UTC+09:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/id.png",
      "svg": "https://flagcdn.com/id.svg"
    }
  },
  {
    "name": {
      "common": "Iran",
      "official": "Islamic Republic of Iran"
    },
    "capital": ["Tehran"],
    "region": "Asia",
    "subregion": "Southern Asia",
    "population": 83992953,
    "area": 1648195,
    "languages": {
      "fas": "Persian (Farsi)"
    },
    "currencies": {
      "IRR": {
        "name": "Iranian rial",
        "symbol": "﷼"
      }
    },
    "borders": ["AFG", "ARM", "AZE", "IRQ", "PAK", "TUR", "TKM"],
    "timezones": ["UTC+03:30"],
    "flags": {
      "png": "https://flagcdn.com/w320/ir.png",
      "svg": "https://flagcdn.com/ir.svg"
    }
  },
  {
    "name": {
      "common": "Iraq",
      "official": "Republic of Iraq"
    },
    "capital": ["Baghdad"],
    "region": "Asia",
    "subregion": "Western Asia",
    "population": 40222503,
    "area": 438317,
    "languages": {
      "ara": "Arabic",
      "arc": "Aramaic",
      "ckb": "Sorani"
    },
    "currencies": {
      "IQD": {
        "name": "Iraqi dinar",
        "symbol": "ع.د"
      }
    },
    "borders": ["IRN", "JOR", "KWT", "SAU", "SYR", "TUR"],
    "timezones": ["UTC+03:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/iq.png",
      "svg": "https://flagcdn.com/iq.svg"
    }
  },
  {
    "name": {
      "common": "Ireland",
      "official": "Republic of Ireland"
    },
    "capital": ["Dublin"],
    "region": "Europe",
    "subregion": "Northern Europe",
    "population": 4994724,
    "area": 70273,
    "languages": {
      "eng": "English",
      "gle": "Irish"
    },
    "currencies": {
      "EUR": {
        "name": "Euro",
        "symbol": "€"
      }
    },
    "borders": ["GBR"],
    "timezones": ["UTC"],
    "flags": {
      "png": "https://flagcdn.com/w320/ie.png",
      "svg": "https://flagcdn.com/ie.svg"
    }
  },
  {
    "name": {
      "common": "Israel",
      "official": "State of Israel"
    },
    "capital": ["Jerusalem"],
    "region": "Asia",
    "subregion": "Western Asia",
    "population": 9216900,
    "area": 20770,
    "languages": {
      "ara": "Arabic",
      "heb": "Hebrew"
    },
    "currencies": {
      "ILS": {
        "name": "Israeli new shekel",
        "symbol": "₪"
      }
    },
    "borders": ["EGY", "JOR", "LBN", "PSE", "SYR"],
    "timezones": ["UTC+02:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/il.png",
      "svg": "https://flagcdn.com/il.svg"
    }
  },
  {
    "name": {
      "common": "Italy",
      "official": "Italian Republic"
    },
    "capital": ["Rome"],
    "region": "Europe",
    "subregion": "Southern Europe",
    "population": 59554023,
    "area": 301336,
    "languages": {
      "ita": "Italian"
    },
    "currencies": {
      "EUR": {
        "name": "Euro",
        "symbol": "€"
      }
    },
    "borders": ["AUT", "FRA", "SMR", "SVN", "CHE", "VAT"],
    "timezones": ["UTC+01:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/it.png",
      "svg": "https://flagcdn.com/it.svg"
    }
  },
  {
    "name": {
      "common": "Jamaica",
      "official": "Jamaica"
    },
    "capital": ["Kingston"],
    "region": "Americas",
    "subregion": "Caribbean",
    "population": 2961161,
    "area": 10991,
    "languages": {
      "eng": "English",
      "jam": "Jamaican Patois"
    },
    "currencies": {
      "JMD": {
        "name": "Jamaican dollar",
        "symbol": "$"
      }
    },
    "borders": [],
    "timezones": ["UTC-05:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/jm.png",
      "svg": "https://flagcdn.com/jm.svg"
    }
  },
  {
    "name": {
      "common": "Japan",
      "official": "Japan"
    },
    "capital": ["Tokyo"],
    "region": "Asia",
    "subregion": "Eastern Asia",
    "population": 125836021,
    "area": 377930,
    "languages": {
      "jpn": "Japanese"
    },
    "currencies": {
      "JPY": {
        "name": "Japanese yen",
        "symbol": "¥"
      }
    },
    "borders": [],
    "timezones": ["UTC+09:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/jp.png",
      "svg": "https://flagcdn.com/jp.svg"
    }
  },
  {
    "name": {
      "common": "Jordan",
      "official": "Hashemite Kingdom of Jordan"
    },
    "capital": ["Amman"],
    "region": "Asia",
    "subregion": "Western Asia",
    "population": 10203140,
    "area": 89342,
    "languages": {
      "ara": "Arabic"
    },
    "currencies": {
      "JOD": {
        "name": "Jordanian dinar",
        "symbol": "د.ا"
      }
    },
    "borders": ["IRQ", "ISR", "PSE", "SAU", "SYR"],
    "timezones": ["UTC+02:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/jo.png",
      "svg": "https://flagcdn.com/jo.svg"
    }
  },
  {
    "name": {
      "common": "Kazakhstan",
      "official": "Republic of Kazakhstan"
    },
    "capital": ["Nur-Sultan"],
    "region": "Asia",
    "subregion": "Central Asia",
    "population": 18754440,
    "area": 2724900,
    "languages": {
      "kaz": "Kazakh",
      "rus": "Russian"
    },
    "currencies": {
      "KZT": {
        "name": "Kazakhstani tenge",
        "symbol": "₸"
      }
    },
    "borders": ["CHN", "KGZ", "RUS", "TKM", "UZB"],
    "timezones": ["UTC+05:00", "UTC+06:00"],
    "flags": {
      "png": "https://flagcdn.com/w320/kz.png",
      "svg": "https://flagcdn.com/kz.svg"
    }
  }
];

module.exports = { data };