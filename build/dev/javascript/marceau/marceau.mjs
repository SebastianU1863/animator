//# sourceMappingURL=marceau.mjs.map
import { toList, List$Empty$const as $List$Empty$const, prepend as listPrepend } from "./gleam.mjs";

export function extension_to_mime_type(extension) {
  if (extension === "123") {
    return "application/vnd.lotus-1-2-3";
  } else if (extension === "3dml") {
    return "text/vnd.in3d.3dml";
  } else if (extension === "3ds") {
    return "image/x-3ds";
  } else if (extension === "3g2") {
    return "video/3gpp2";
  } else if (extension === "3gp") {
    return "video/3gpp";
  } else if (extension === "7z") {
    return "application/x-7z-compressed";
  } else if (extension === "aab") {
    return "application/x-authorware-bin";
  } else if (extension === "aac") {
    return "audio/x-aac";
  } else if (extension === "aam") {
    return "application/x-authorware-map";
  } else if (extension === "aas") {
    return "application/x-authorware-seg";
  } else if (extension === "abw") {
    return "application/x-abiword";
  } else if (extension === "ac") {
    return "application/pkix-attr-cert";
  } else if (extension === "acc") {
    return "application/vnd.americandynamics.acc";
  } else if (extension === "ace") {
    return "application/x-ace-compressed";
  } else if (extension === "acu") {
    return "application/vnd.acucobol";
  } else if (extension === "acutc") {
    return "application/vnd.acucorp";
  } else if (extension === "adp") {
    return "audio/adpcm";
  } else if (extension === "aep") {
    return "application/vnd.audiograph";
  } else if (extension === "afm") {
    return "application/x-font-type1";
  } else if (extension === "afp") {
    return "application/vnd.ibm.modcap";
  } else if (extension === "ahead") {
    return "application/vnd.ahead.space";
  } else if (extension === "ai") {
    return "application/postscript";
  } else if (extension === "aif") {
    return "audio/x-aiff";
  } else if (extension === "aifc") {
    return "audio/x-aiff";
  } else if (extension === "aiff") {
    return "audio/x-aiff";
  } else if (extension === "air") {
    return "application/vnd.adobe.air-application-installer-package+zip";
  } else if (extension === "ait") {
    return "application/vnd.dvb.ait";
  } else if (extension === "ami") {
    return "application/vnd.amiga.ami";
  } else if (extension === "apk") {
    return "application/vnd.android.package-archive";
  } else if (extension === "appcache") {
    return "text/cache-manifest";
  } else if (extension === "application") {
    return "application/x-ms-application";
  } else if (extension === "apr") {
    return "application/vnd.lotus-approach";
  } else if (extension === "arc") {
    return "application/x-freearc";
  } else if (extension === "asc") {
    return "application/pgp-signature";
  } else if (extension === "asf") {
    return "video/x-ms-asf";
  } else if (extension === "asm") {
    return "text/x-asm";
  } else if (extension === "aso") {
    return "application/vnd.accpac.simply.aso";
  } else if (extension === "asx") {
    return "video/x-ms-asf";
  } else if (extension === "atc") {
    return "application/vnd.acucorp";
  } else if (extension === "atom") {
    return "application/atom+xml";
  } else if (extension === "atomcat") {
    return "application/atomcat+xml";
  } else if (extension === "atomsvc") {
    return "application/atomsvc+xml";
  } else if (extension === "atx") {
    return "application/vnd.antix.game-component";
  } else if (extension === "au") {
    return "audio/basic";
  } else if (extension === "avi") {
    return "video/x-msvideo";
  } else if (extension === "avif") {
    return "image/avif";
  } else if (extension === "aw") {
    return "application/applixware";
  } else if (extension === "azf") {
    return "application/vnd.airzip.filesecure.azf";
  } else if (extension === "azs") {
    return "application/vnd.airzip.filesecure.azs";
  } else if (extension === "azw") {
    return "application/vnd.amazon.ebook";
  } else if (extension === "bat") {
    return "application/x-msdownload";
  } else if (extension === "bcpio") {
    return "application/x-bcpio";
  } else if (extension === "bdf") {
    return "application/x-font-bdf";
  } else if (extension === "bdm") {
    return "application/vnd.syncml.dm+wbxml";
  } else if (extension === "bed") {
    return "application/vnd.realvnc.bed";
  } else if (extension === "bh2") {
    return "application/vnd.fujitsu.oasysprs";
  } else if (extension === "bin") {
    return "application/octet-stream";
  } else if (extension === "blb") {
    return "application/x-blorb";
  } else if (extension === "blorb") {
    return "application/x-blorb";
  } else if (extension === "bmi") {
    return "application/vnd.bmi";
  } else if (extension === "bmp") {
    return "image/bmp";
  } else if (extension === "book") {
    return "application/vnd.framemaker";
  } else if (extension === "box") {
    return "application/vnd.previewsystems.box";
  } else if (extension === "boz") {
    return "application/x-bzip2";
  } else if (extension === "bpk") {
    return "application/octet-stream";
  } else if (extension === "btif") {
    return "image/prs.btif";
  } else if (extension === "bz") {
    return "application/x-bzip";
  } else if (extension === "bz2") {
    return "application/x-bzip2";
  } else if (extension === "c") {
    return "text/x-c";
  } else if (extension === "c11amc") {
    return "application/vnd.cluetrust.cartomobile-config";
  } else if (extension === "c11amz") {
    return "application/vnd.cluetrust.cartomobile-config-pkg";
  } else if (extension === "c4d") {
    return "application/vnd.clonk.c4group";
  } else if (extension === "c4f") {
    return "application/vnd.clonk.c4group";
  } else if (extension === "c4g") {
    return "application/vnd.clonk.c4group";
  } else if (extension === "c4p") {
    return "application/vnd.clonk.c4group";
  } else if (extension === "c4u") {
    return "application/vnd.clonk.c4group";
  } else if (extension === "cab") {
    return "application/vnd.ms-cab-compressed";
  } else if (extension === "caf") {
    return "audio/x-caf";
  } else if (extension === "cap") {
    return "application/vnd.tcpdump.pcap";
  } else if (extension === "car") {
    return "application/vnd.curl.car";
  } else if (extension === "cat") {
    return "application/vnd.ms-pki.seccat";
  } else if (extension === "cb7") {
    return "application/x-cbr";
  } else if (extension === "cba") {
    return "application/x-cbr";
  } else if (extension === "cbr") {
    return "application/x-cbr";
  } else if (extension === "cbt") {
    return "application/x-cbr";
  } else if (extension === "cbz") {
    return "application/x-cbr";
  } else if (extension === "cc") {
    return "text/x-c";
  } else if (extension === "cct") {
    return "application/x-director";
  } else if (extension === "ccxml") {
    return "application/ccxml+xml";
  } else if (extension === "cdbcmsg") {
    return "application/vnd.contact.cmsg";
  } else if (extension === "cdf") {
    return "application/x-netcdf";
  } else if (extension === "cdkey") {
    return "application/vnd.mediastation.cdkey";
  } else if (extension === "cdmia") {
    return "application/cdmi-capability";
  } else if (extension === "cdmic") {
    return "application/cdmi-container";
  } else if (extension === "cdmid") {
    return "application/cdmi-domain";
  } else if (extension === "cdmio") {
    return "application/cdmi-object";
  } else if (extension === "cdmiq") {
    return "application/cdmi-queue";
  } else if (extension === "cdx") {
    return "chemical/x-cdx";
  } else if (extension === "cdxml") {
    return "application/vnd.chemdraw+xml";
  } else if (extension === "cdy") {
    return "application/vnd.cinderella";
  } else if (extension === "cer") {
    return "application/pkix-cert";
  } else if (extension === "cfs") {
    return "application/x-cfs-compressed";
  } else if (extension === "cgm") {
    return "image/cgm";
  } else if (extension === "chat") {
    return "application/x-chat";
  } else if (extension === "chm") {
    return "application/vnd.ms-htmlhelp";
  } else if (extension === "chrt") {
    return "application/vnd.kde.kchart";
  } else if (extension === "cif") {
    return "chemical/x-cif";
  } else if (extension === "cii") {
    return "application/vnd.anser-web-certificate-issue-initiation";
  } else if (extension === "cil") {
    return "application/vnd.ms-artgalry";
  } else if (extension === "cla") {
    return "application/vnd.claymore";
  } else if (extension === "class") {
    return "application/java-vm";
  } else if (extension === "clkk") {
    return "application/vnd.crick.clicker.keyboard";
  } else if (extension === "clkp") {
    return "application/vnd.crick.clicker.palette";
  } else if (extension === "clkt") {
    return "application/vnd.crick.clicker.template";
  } else if (extension === "clkw") {
    return "application/vnd.crick.clicker.wordbank";
  } else if (extension === "clkx") {
    return "application/vnd.crick.clicker";
  } else if (extension === "clp") {
    return "application/x-msclip";
  } else if (extension === "cmc") {
    return "application/vnd.cosmocaller";
  } else if (extension === "cmdf") {
    return "chemical/x-cmdf";
  } else if (extension === "cml") {
    return "chemical/x-cml";
  } else if (extension === "cmp") {
    return "application/vnd.yellowriver-custom-menu";
  } else if (extension === "cmx") {
    return "image/x-cmx";
  } else if (extension === "cod") {
    return "application/vnd.rim.cod";
  } else if (extension === "com") {
    return "application/x-msdownload";
  } else if (extension === "conf") {
    return "text/plain";
  } else if (extension === "cpio") {
    return "application/x-cpio";
  } else if (extension === "cpp") {
    return "text/x-c";
  } else if (extension === "cpt") {
    return "application/mac-compactpro";
  } else if (extension === "crd") {
    return "application/x-mscardfile";
  } else if (extension === "crl") {
    return "application/pkix-crl";
  } else if (extension === "crt") {
    return "application/x-x509-ca-cert";
  } else if (extension === "cryptonote") {
    return "application/vnd.rig.cryptonote";
  } else if (extension === "csh") {
    return "application/x-csh";
  } else if (extension === "csml") {
    return "chemical/x-csml";
  } else if (extension === "csp") {
    return "application/vnd.commonspace";
  } else if (extension === "css") {
    return "text/css";
  } else if (extension === "cst") {
    return "application/x-director";
  } else if (extension === "csv") {
    return "text/csv";
  } else if (extension === "cu") {
    return "application/cu-seeme";
  } else if (extension === "curl") {
    return "text/vnd.curl";
  } else if (extension === "cww") {
    return "application/prs.cww";
  } else if (extension === "cxt") {
    return "application/x-director";
  } else if (extension === "cxx") {
    return "text/x-c";
  } else if (extension === "dae") {
    return "model/vnd.collada+xml";
  } else if (extension === "daf") {
    return "application/vnd.mobius.daf";
  } else if (extension === "dart") {
    return "application/vnd.dart";
  } else if (extension === "dataless") {
    return "application/vnd.fdsn.seed";
  } else if (extension === "davmount") {
    return "application/davmount+xml";
  } else if (extension === "dbk") {
    return "application/docbook+xml";
  } else if (extension === "dcr") {
    return "application/x-director";
  } else if (extension === "dcurl") {
    return "text/vnd.curl.dcurl";
  } else if (extension === "dd2") {
    return "application/vnd.oma.dd2+xml";
  } else if (extension === "ddd") {
    return "application/vnd.fujixerox.ddd";
  } else if (extension === "deb") {
    return "application/x-debian-package";
  } else if (extension === "def") {
    return "text/plain";
  } else if (extension === "deploy") {
    return "application/octet-stream";
  } else if (extension === "der") {
    return "application/x-x509-ca-cert";
  } else if (extension === "dfac") {
    return "application/vnd.dreamfactory";
  } else if (extension === "dgc") {
    return "application/x-dgc-compressed";
  } else if (extension === "dic") {
    return "text/x-c";
  } else if (extension === "dir") {
    return "application/x-director";
  } else if (extension === "dis") {
    return "application/vnd.mobius.dis";
  } else if (extension === "dist") {
    return "application/octet-stream";
  } else if (extension === "distz") {
    return "application/octet-stream";
  } else if (extension === "djv") {
    return "image/vnd.djvu";
  } else if (extension === "djvu") {
    return "image/vnd.djvu";
  } else if (extension === "dll") {
    return "application/x-msdownload";
  } else if (extension === "dmg") {
    return "application/x-apple-diskimage";
  } else if (extension === "dmp") {
    return "application/vnd.tcpdump.pcap";
  } else if (extension === "dms") {
    return "application/octet-stream";
  } else if (extension === "dna") {
    return "application/vnd.dna";
  } else if (extension === "doc") {
    return "application/msword";
  } else if (extension === "docm") {
    return "application/vnd.ms-word.document.macroenabled.12";
  } else if (extension === "docx") {
    return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  } else if (extension === "dot") {
    return "application/msword";
  } else if (extension === "dotm") {
    return "application/vnd.ms-word.template.macroenabled.12";
  } else if (extension === "dotx") {
    return "application/vnd.openxmlformats-officedocument.wordprocessingml.template";
  } else if (extension === "dp") {
    return "application/vnd.osgi.dp";
  } else if (extension === "dpg") {
    return "application/vnd.dpgraph";
  } else if (extension === "dra") {
    return "audio/vnd.dra";
  } else if (extension === "dsc") {
    return "text/prs.lines.tag";
  } else if (extension === "dssc") {
    return "application/dssc+der";
  } else if (extension === "dtb") {
    return "application/x-dtbook+xml";
  } else if (extension === "dtd") {
    return "application/xml-dtd";
  } else if (extension === "dts") {
    return "audio/vnd.dts";
  } else if (extension === "dtshd") {
    return "audio/vnd.dts.hd";
  } else if (extension === "dump") {
    return "application/octet-stream";
  } else if (extension === "dvb") {
    return "video/vnd.dvb.file";
  } else if (extension === "dvi") {
    return "application/x-dvi";
  } else if (extension === "dwf") {
    return "model/vnd.dwf";
  } else if (extension === "dwg") {
    return "image/vnd.dwg";
  } else if (extension === "dxf") {
    return "image/vnd.dxf";
  } else if (extension === "dxp") {
    return "application/vnd.spotfire.dxp";
  } else if (extension === "dxr") {
    return "application/x-director";
  } else if (extension === "ecelp4800") {
    return "audio/vnd.nuera.ecelp4800";
  } else if (extension === "ecelp7470") {
    return "audio/vnd.nuera.ecelp7470";
  } else if (extension === "ecelp9600") {
    return "audio/vnd.nuera.ecelp9600";
  } else if (extension === "ecma") {
    return "application/ecmascript";
  } else if (extension === "edm") {
    return "application/vnd.novadigm.edm";
  } else if (extension === "edx") {
    return "application/vnd.novadigm.edx";
  } else if (extension === "efif") {
    return "application/vnd.picsel";
  } else if (extension === "ei6") {
    return "application/vnd.pg.osasli";
  } else if (extension === "elc") {
    return "application/octet-stream";
  } else if (extension === "emf") {
    return "application/x-msmetafile";
  } else if (extension === "eml") {
    return "message/rfc822";
  } else if (extension === "emma") {
    return "application/emma+xml";
  } else if (extension === "emz") {
    return "application/x-msmetafile";
  } else if (extension === "eol") {
    return "audio/vnd.digital-winds";
  } else if (extension === "eot") {
    return "application/vnd.ms-fontobject";
  } else if (extension === "eps") {
    return "application/postscript";
  } else if (extension === "epub") {
    return "application/epub+zip";
  } else if (extension === "es3") {
    return "application/vnd.eszigno3+xml";
  } else if (extension === "esa") {
    return "application/vnd.osgi.subsystem";
  } else if (extension === "esf") {
    return "application/vnd.epson.esf";
  } else if (extension === "et3") {
    return "application/vnd.eszigno3+xml";
  } else if (extension === "etx") {
    return "text/x-setext";
  } else if (extension === "eva") {
    return "application/x-eva";
  } else if (extension === "evy") {
    return "application/x-envoy";
  } else if (extension === "exe") {
    return "application/x-msdownload";
  } else if (extension === "exi") {
    return "application/exi";
  } else if (extension === "ext") {
    return "application/vnd.novadigm.ext";
  } else if (extension === "ez") {
    return "application/andrew-inset";
  } else if (extension === "ez2") {
    return "application/vnd.ezpix-album";
  } else if (extension === "ez3") {
    return "application/vnd.ezpix-package";
  } else if (extension === "f") {
    return "text/x-fortran";
  } else if (extension === "f4v") {
    return "video/x-f4v";
  } else if (extension === "f77") {
    return "text/x-fortran";
  } else if (extension === "f90") {
    return "text/x-fortran";
  } else if (extension === "fbs") {
    return "image/vnd.fastbidsheet";
  } else if (extension === "fcdt") {
    return "application/vnd.adobe.formscentral.fcdt";
  } else if (extension === "fcs") {
    return "application/vnd.isac.fcs";
  } else if (extension === "fdf") {
    return "application/vnd.fdf";
  } else if (extension === "fe_launch") {
    return "application/vnd.denovo.fcselayout-link";
  } else if (extension === "fg5") {
    return "application/vnd.fujitsu.oasysgp";
  } else if (extension === "fgd") {
    return "application/x-director";
  } else if (extension === "fh") {
    return "image/x-freehand";
  } else if (extension === "fh4") {
    return "image/x-freehand";
  } else if (extension === "fh5") {
    return "image/x-freehand";
  } else if (extension === "fh7") {
    return "image/x-freehand";
  } else if (extension === "fhc") {
    return "image/x-freehand";
  } else if (extension === "fig") {
    return "application/x-xfig";
  } else if (extension === "flac") {
    return "audio/x-flac";
  } else if (extension === "fli") {
    return "video/x-fli";
  } else if (extension === "flo") {
    return "application/vnd.micrografx.flo";
  } else if (extension === "flv") {
    return "video/x-flv";
  } else if (extension === "flw") {
    return "application/vnd.kde.kivio";
  } else if (extension === "flx") {
    return "text/vnd.fmi.flexstor";
  } else if (extension === "fly") {
    return "text/vnd.fly";
  } else if (extension === "fm") {
    return "application/vnd.framemaker";
  } else if (extension === "fnc") {
    return "application/vnd.frogans.fnc";
  } else if (extension === "for") {
    return "text/x-fortran";
  } else if (extension === "fpx") {
    return "image/vnd.fpx";
  } else if (extension === "frame") {
    return "application/vnd.framemaker";
  } else if (extension === "fsc") {
    return "application/vnd.fsc.weblaunch";
  } else if (extension === "fst") {
    return "image/vnd.fst";
  } else if (extension === "ftc") {
    return "application/vnd.fluxtime.clip";
  } else if (extension === "fti") {
    return "application/vnd.anser-web-funds-transfer-initiation";
  } else if (extension === "fvt") {
    return "video/vnd.fvt";
  } else if (extension === "fxp") {
    return "application/vnd.adobe.fxp";
  } else if (extension === "fxpl") {
    return "application/vnd.adobe.fxp";
  } else if (extension === "fzs") {
    return "application/vnd.fuzzysheet";
  } else if (extension === "g2w") {
    return "application/vnd.geoplan";
  } else if (extension === "g3") {
    return "image/g3fax";
  } else if (extension === "g3w") {
    return "application/vnd.geospace";
  } else if (extension === "gac") {
    return "application/vnd.groove-account";
  } else if (extension === "gam") {
    return "application/x-tads";
  } else if (extension === "gbr") {
    return "application/rpki-ghostbusters";
  } else if (extension === "gca") {
    return "application/x-gca-compressed";
  } else if (extension === "gdl") {
    return "model/vnd.gdl";
  } else if (extension === "geo") {
    return "application/vnd.dynageo";
  } else if (extension === "gex") {
    return "application/vnd.geometry-explorer";
  } else if (extension === "ggb") {
    return "application/vnd.geogebra.file";
  } else if (extension === "ggs") {
    return "application/vnd.geogebra.slides";
  } else if (extension === "ggt") {
    return "application/vnd.geogebra.tool";
  } else if (extension === "ghf") {
    return "application/vnd.groove-help";
  } else if (extension === "gif") {
    return "image/gif";
  } else if (extension === "gim") {
    return "application/vnd.groove-identity-message";
  } else if (extension === "gml") {
    return "application/gml+xml";
  } else if (extension === "gmx") {
    return "application/vnd.gmx";
  } else if (extension === "gnumeric") {
    return "application/x-gnumeric";
  } else if (extension === "gph") {
    return "application/vnd.flographit";
  } else if (extension === "gpx") {
    return "application/gpx+xml";
  } else if (extension === "gqf") {
    return "application/vnd.grafeq";
  } else if (extension === "gqs") {
    return "application/vnd.grafeq";
  } else if (extension === "gram") {
    return "application/srgs";
  } else if (extension === "gramps") {
    return "application/x-gramps-xml";
  } else if (extension === "gre") {
    return "application/vnd.geometry-explorer";
  } else if (extension === "grv") {
    return "application/vnd.groove-injector";
  } else if (extension === "grxml") {
    return "application/srgs+xml";
  } else if (extension === "gsf") {
    return "application/x-font-ghostscript";
  } else if (extension === "gtar") {
    return "application/x-gtar";
  } else if (extension === "gtm") {
    return "application/vnd.groove-tool-message";
  } else if (extension === "gtw") {
    return "model/vnd.gtw";
  } else if (extension === "gv") {
    return "text/vnd.graphviz";
  } else if (extension === "gxf") {
    return "application/gxf";
  } else if (extension === "gxt") {
    return "application/vnd.geonext";
  } else if (extension === "h") {
    return "text/x-c";
  } else if (extension === "h261") {
    return "video/h261";
  } else if (extension === "h263") {
    return "video/h263";
  } else if (extension === "h264") {
    return "video/h264";
  } else if (extension === "hal") {
    return "application/vnd.hal+xml";
  } else if (extension === "hbci") {
    return "application/vnd.hbci";
  } else if (extension === "hdf") {
    return "application/x-hdf";
  } else if (extension === "hh") {
    return "text/x-c";
  } else if (extension === "hlp") {
    return "application/winhlp";
  } else if (extension === "hpgl") {
    return "application/vnd.hp-hpgl";
  } else if (extension === "hpid") {
    return "application/vnd.hp-hpid";
  } else if (extension === "hps") {
    return "application/vnd.hp-hps";
  } else if (extension === "hqx") {
    return "application/mac-binhex40";
  } else if (extension === "htke") {
    return "application/vnd.kenameaapp";
  } else if (extension === "htm") {
    return "text/html";
  } else if (extension === "html") {
    return "text/html";
  } else if (extension === "hvd") {
    return "application/vnd.yamaha.hv-dic";
  } else if (extension === "hvp") {
    return "application/vnd.yamaha.hv-voice";
  } else if (extension === "hvs") {
    return "application/vnd.yamaha.hv-script";
  } else if (extension === "i2g") {
    return "application/vnd.intergeo";
  } else if (extension === "icc") {
    return "application/vnd.iccprofile";
  } else if (extension === "ice") {
    return "x-conference/x-cooltalk";
  } else if (extension === "icm") {
    return "application/vnd.iccprofile";
  } else if (extension === "ico") {
    return "image/x-icon";
  } else if (extension === "ics") {
    return "text/calendar";
  } else if (extension === "ief") {
    return "image/ief";
  } else if (extension === "ifb") {
    return "text/calendar";
  } else if (extension === "ifm") {
    return "application/vnd.shana.informed.formdata";
  } else if (extension === "iges") {
    return "model/iges";
  } else if (extension === "igl") {
    return "application/vnd.igloader";
  } else if (extension === "igm") {
    return "application/vnd.insors.igm";
  } else if (extension === "igs") {
    return "model/iges";
  } else if (extension === "igx") {
    return "application/vnd.micrografx.igx";
  } else if (extension === "iif") {
    return "application/vnd.shana.informed.interchange";
  } else if (extension === "imp") {
    return "application/vnd.accpac.simply.imp";
  } else if (extension === "ims") {
    return "application/vnd.ms-ims";
  } else if (extension === "in") {
    return "text/plain";
  } else if (extension === "ink") {
    return "application/inkml+xml";
  } else if (extension === "inkml") {
    return "application/inkml+xml";
  } else if (extension === "install") {
    return "application/x-install-instructions";
  } else if (extension === "iota") {
    return "application/vnd.astraea-software.iota";
  } else if (extension === "ipfix") {
    return "application/ipfix";
  } else if (extension === "ipk") {
    return "application/vnd.shana.informed.package";
  } else if (extension === "irm") {
    return "application/vnd.ibm.rights-management";
  } else if (extension === "irp") {
    return "application/vnd.irepository.package+xml";
  } else if (extension === "iso") {
    return "application/x-iso9660-image";
  } else if (extension === "itp") {
    return "application/vnd.shana.informed.formtemplate";
  } else if (extension === "ivp") {
    return "application/vnd.immervision-ivp";
  } else if (extension === "ivu") {
    return "application/vnd.immervision-ivu";
  } else if (extension === "jad") {
    return "text/vnd.sun.j2me.app-descriptor";
  } else if (extension === "jam") {
    return "application/vnd.jam";
  } else if (extension === "jar") {
    return "application/java-archive";
  } else if (extension === "java") {
    return "text/x-java-source";
  } else if (extension === "jisp") {
    return "application/vnd.jisp";
  } else if (extension === "jlt") {
    return "application/vnd.hp-jlyt";
  } else if (extension === "jnlp") {
    return "application/x-java-jnlp-file";
  } else if (extension === "joda") {
    return "application/vnd.joost.joda-archive";
  } else if (extension === "jpe") {
    return "image/jpeg";
  } else if (extension === "jpeg") {
    return "image/jpeg";
  } else if (extension === "jpg") {
    return "image/jpeg";
  } else if (extension === "jpgm") {
    return "video/jpm";
  } else if (extension === "jpgv") {
    return "video/jpeg";
  } else if (extension === "jpm") {
    return "video/jpm";
  } else if (extension === "js") {
    return "text/javascript";
  } else if (extension === "json") {
    return "application/json";
  } else if (extension === "jsonml") {
    return "application/jsonml+json";
  } else if (extension === "jxl") {
    return "image/jxl";
  } else if (extension === "kar") {
    return "audio/midi";
  } else if (extension === "karbon") {
    return "application/vnd.kde.karbon";
  } else if (extension === "kfo") {
    return "application/vnd.kde.kformula";
  } else if (extension === "kia") {
    return "application/vnd.kidspiration";
  } else if (extension === "kml") {
    return "application/vnd.google-earth.kml+xml";
  } else if (extension === "kmz") {
    return "application/vnd.google-earth.kmz";
  } else if (extension === "kne") {
    return "application/vnd.kinar";
  } else if (extension === "knp") {
    return "application/vnd.kinar";
  } else if (extension === "kon") {
    return "application/vnd.kde.kontour";
  } else if (extension === "kpr") {
    return "application/vnd.kde.kpresenter";
  } else if (extension === "kpt") {
    return "application/vnd.kde.kpresenter";
  } else if (extension === "kpxx") {
    return "application/vnd.ds-keypoint";
  } else if (extension === "ksp") {
    return "application/vnd.kde.kspread";
  } else if (extension === "ktr") {
    return "application/vnd.kahootz";
  } else if (extension === "ktx") {
    return "image/ktx";
  } else if (extension === "ktz") {
    return "application/vnd.kahootz";
  } else if (extension === "kwd") {
    return "application/vnd.kde.kword";
  } else if (extension === "kwt") {
    return "application/vnd.kde.kword";
  } else if (extension === "lasxml") {
    return "application/vnd.las.las+xml";
  } else if (extension === "latex") {
    return "application/x-latex";
  } else if (extension === "lbd") {
    return "application/vnd.llamagraphics.life-balance.desktop";
  } else if (extension === "lbe") {
    return "application/vnd.llamagraphics.life-balance.exchange+xml";
  } else if (extension === "les") {
    return "application/vnd.hhe.lesson-player";
  } else if (extension === "lha") {
    return "application/x-lzh-compressed";
  } else if (extension === "link66") {
    return "application/vnd.route66.link66+xml";
  } else if (extension === "list") {
    return "text/plain";
  } else if (extension === "list3820") {
    return "application/vnd.ibm.modcap";
  } else if (extension === "listafp") {
    return "application/vnd.ibm.modcap";
  } else if (extension === "lnk") {
    return "application/x-ms-shortcut";
  } else if (extension === "log") {
    return "text/plain";
  } else if (extension === "lostxml") {
    return "application/lost+xml";
  } else if (extension === "lrf") {
    return "application/octet-stream";
  } else if (extension === "lrm") {
    return "application/vnd.ms-lrm";
  } else if (extension === "ltf") {
    return "application/vnd.frogans.ltf";
  } else if (extension === "lvp") {
    return "audio/vnd.lucent.voice";
  } else if (extension === "lwp") {
    return "application/vnd.lotus-wordpro";
  } else if (extension === "lzh") {
    return "application/x-lzh-compressed";
  } else if (extension === "m13") {
    return "application/x-msmediaview";
  } else if (extension === "m14") {
    return "application/x-msmediaview";
  } else if (extension === "m1v") {
    return "video/mpeg";
  } else if (extension === "m21") {
    return "application/mp21";
  } else if (extension === "m2a") {
    return "audio/mpeg";
  } else if (extension === "m2t") {
    return "video/mp2t";
  } else if (extension === "m2ts") {
    return "video/mp2t";
  } else if (extension === "m2v") {
    return "video/mpeg";
  } else if (extension === "m3a") {
    return "audio/mpeg";
  } else if (extension === "m3u") {
    return "audio/x-mpegurl";
  } else if (extension === "m3u8") {
    return "application/vnd.apple.mpegurl";
  } else if (extension === "m4a") {
    return "audio/mp4";
  } else if (extension === "m4u") {
    return "video/vnd.mpegurl";
  } else if (extension === "m4v") {
    return "video/x-m4v";
  } else if (extension === "ma") {
    return "application/mathematica";
  } else if (extension === "mads") {
    return "application/mads+xml";
  } else if (extension === "mag") {
    return "application/vnd.ecowin.chart";
  } else if (extension === "maker") {
    return "application/vnd.framemaker";
  } else if (extension === "man") {
    return "text/troff";
  } else if (extension === "mar") {
    return "application/octet-stream";
  } else if (extension === "mathml") {
    return "application/mathml+xml";
  } else if (extension === "mb") {
    return "application/mathematica";
  } else if (extension === "mbk") {
    return "application/vnd.mobius.mbk";
  } else if (extension === "mbox") {
    return "application/mbox";
  } else if (extension === "mc1") {
    return "application/vnd.medcalcdata";
  } else if (extension === "mcd") {
    return "application/vnd.mcd";
  } else if (extension === "mcurl") {
    return "text/vnd.curl.mcurl";
  } else if (extension === "mdb") {
    return "application/x-msaccess";
  } else if (extension === "mdi") {
    return "image/vnd.ms-modi";
  } else if (extension === "me") {
    return "text/troff";
  } else if (extension === "mesh") {
    return "model/mesh";
  } else if (extension === "meta4") {
    return "application/metalink4+xml";
  } else if (extension === "metalink") {
    return "application/metalink+xml";
  } else if (extension === "mets") {
    return "application/mets+xml";
  } else if (extension === "mfm") {
    return "application/vnd.mfmp";
  } else if (extension === "mft") {
    return "application/rpki-manifest";
  } else if (extension === "mgp") {
    return "application/vnd.osgeo.mapguide.package";
  } else if (extension === "mgz") {
    return "application/vnd.proteus.magazine";
  } else if (extension === "mid") {
    return "audio/midi";
  } else if (extension === "midi") {
    return "audio/midi";
  } else if (extension === "mie") {
    return "application/x-mie";
  } else if (extension === "mif") {
    return "application/vnd.mif";
  } else if (extension === "mime") {
    return "message/rfc822";
  } else if (extension === "mj2") {
    return "video/mj2";
  } else if (extension === "mjp2") {
    return "video/mj2";
  } else if (extension === "mjs") {
    return "text/javascript";
  } else if (extension === "mk3d") {
    return "video/x-matroska";
  } else if (extension === "mka") {
    return "audio/x-matroska";
  } else if (extension === "mks") {
    return "video/x-matroska";
  } else if (extension === "mkv") {
    return "video/x-matroska";
  } else if (extension === "mlp") {
    return "application/vnd.dolby.mlp";
  } else if (extension === "mmd") {
    return "application/vnd.chipnuts.karaoke-mmd";
  } else if (extension === "mmf") {
    return "application/vnd.smaf";
  } else if (extension === "mmr") {
    return "image/vnd.fujixerox.edmics-mmr";
  } else if (extension === "mng") {
    return "video/x-mng";
  } else if (extension === "mny") {
    return "application/x-msmoney";
  } else if (extension === "mobi") {
    return "application/x-mobipocket-ebook";
  } else if (extension === "mods") {
    return "application/mods+xml";
  } else if (extension === "mov") {
    return "video/quicktime";
  } else if (extension === "movie") {
    return "video/x-sgi-movie";
  } else if (extension === "mp2") {
    return "audio/mpeg";
  } else if (extension === "mp21") {
    return "application/mp21";
  } else if (extension === "mp2a") {
    return "audio/mpeg";
  } else if (extension === "mp3") {
    return "audio/mpeg";
  } else if (extension === "mp4") {
    return "video/mp4";
  } else if (extension === "mp4a") {
    return "audio/mp4";
  } else if (extension === "mp4s") {
    return "application/mp4";
  } else if (extension === "mp4v") {
    return "video/mp4";
  } else if (extension === "mpc") {
    return "application/vnd.mophun.certificate";
  } else if (extension === "mpe") {
    return "video/mpeg";
  } else if (extension === "mpeg") {
    return "video/mpeg";
  } else if (extension === "mpg") {
    return "video/mpeg";
  } else if (extension === "mpg4") {
    return "video/mp4";
  } else if (extension === "mpga") {
    return "audio/mpeg";
  } else if (extension === "mpkg") {
    return "application/vnd.apple.installer+xml";
  } else if (extension === "mpm") {
    return "application/vnd.blueice.multipass";
  } else if (extension === "mpn") {
    return "application/vnd.mophun.application";
  } else if (extension === "mpp") {
    return "application/vnd.ms-project";
  } else if (extension === "mpt") {
    return "application/vnd.ms-project";
  } else if (extension === "mpy") {
    return "application/vnd.ibm.minipay";
  } else if (extension === "mqy") {
    return "application/vnd.mobius.mqy";
  } else if (extension === "mrc") {
    return "application/marc";
  } else if (extension === "mrcx") {
    return "application/marcxml+xml";
  } else if (extension === "ms") {
    return "text/troff";
  } else if (extension === "mscml") {
    return "application/mediaservercontrol+xml";
  } else if (extension === "mseed") {
    return "application/vnd.fdsn.mseed";
  } else if (extension === "mseq") {
    return "application/vnd.mseq";
  } else if (extension === "msf") {
    return "application/vnd.epson.msf";
  } else if (extension === "msh") {
    return "model/mesh";
  } else if (extension === "msi") {
    return "application/x-msdownload";
  } else if (extension === "msl") {
    return "application/vnd.mobius.msl";
  } else if (extension === "msty") {
    return "application/vnd.muvee.style";
  } else if (extension === "mts") {
    return "video/mp2t";
  } else if (extension === "mus") {
    return "application/vnd.musician";
  } else if (extension === "musicxml") {
    return "application/vnd.recordare.musicxml+xml";
  } else if (extension === "mvb") {
    return "application/x-msmediaview";
  } else if (extension === "mwf") {
    return "application/vnd.mfer";
  } else if (extension === "mxf") {
    return "application/mxf";
  } else if (extension === "mxl") {
    return "application/vnd.recordare.musicxml";
  } else if (extension === "mxml") {
    return "application/xv+xml";
  } else if (extension === "mxs") {
    return "application/vnd.triscape.mxs";
  } else if (extension === "mxu") {
    return "video/vnd.mpegurl";
  } else if (extension === "n-gage") {
    return "application/vnd.nokia.n-gage.symbian.install";
  } else if (extension === "n3") {
    return "text/n3";
  } else if (extension === "nb") {
    return "application/mathematica";
  } else if (extension === "nbp") {
    return "application/vnd.wolfram.player";
  } else if (extension === "nc") {
    return "application/x-netcdf";
  } else if (extension === "ncx") {
    return "application/x-dtbncx+xml";
  } else if (extension === "nfo") {
    return "text/x-nfo";
  } else if (extension === "ngdat") {
    return "application/vnd.nokia.n-gage.data";
  } else if (extension === "nitf") {
    return "application/vnd.nitf";
  } else if (extension === "nlu") {
    return "application/vnd.neurolanguage.nlu";
  } else if (extension === "nml") {
    return "application/vnd.enliven";
  } else if (extension === "nnd") {
    return "application/vnd.noblenet-directory";
  } else if (extension === "nns") {
    return "application/vnd.noblenet-sealer";
  } else if (extension === "nnw") {
    return "application/vnd.noblenet-web";
  } else if (extension === "npx") {
    return "image/vnd.net-fpx";
  } else if (extension === "nsc") {
    return "application/x-conference";
  } else if (extension === "nsf") {
    return "application/vnd.lotus-notes";
  } else if (extension === "ntf") {
    return "application/vnd.nitf";
  } else if (extension === "nzb") {
    return "application/x-nzb";
  } else if (extension === "oa2") {
    return "application/vnd.fujitsu.oasys2";
  } else if (extension === "oa3") {
    return "application/vnd.fujitsu.oasys3";
  } else if (extension === "oas") {
    return "application/vnd.fujitsu.oasys";
  } else if (extension === "obd") {
    return "application/x-msbinder";
  } else if (extension === "obj") {
    return "application/x-tgif";
  } else if (extension === "oda") {
    return "application/oda";
  } else if (extension === "odb") {
    return "application/vnd.oasis.opendocument.database";
  } else if (extension === "odc") {
    return "application/vnd.oasis.opendocument.chart";
  } else if (extension === "odf") {
    return "application/vnd.oasis.opendocument.formula";
  } else if (extension === "odft") {
    return "application/vnd.oasis.opendocument.formula-template";
  } else if (extension === "odg") {
    return "application/vnd.oasis.opendocument.graphics";
  } else if (extension === "odi") {
    return "application/vnd.oasis.opendocument.image";
  } else if (extension === "odm") {
    return "application/vnd.oasis.opendocument.text-master";
  } else if (extension === "odp") {
    return "application/vnd.oasis.opendocument.presentation";
  } else if (extension === "ods") {
    return "application/vnd.oasis.opendocument.spreadsheet";
  } else if (extension === "odt") {
    return "application/vnd.oasis.opendocument.text";
  } else if (extension === "oga") {
    return "audio/ogg";
  } else if (extension === "ogg") {
    return "audio/ogg";
  } else if (extension === "ogv") {
    return "video/ogg";
  } else if (extension === "ogx") {
    return "application/ogg";
  } else if (extension === "omdoc") {
    return "application/omdoc+xml";
  } else if (extension === "onepkg") {
    return "application/onenote";
  } else if (extension === "onetmp") {
    return "application/onenote";
  } else if (extension === "onetoc") {
    return "application/onenote";
  } else if (extension === "onetoc2") {
    return "application/onenote";
  } else if (extension === "opf") {
    return "application/oebps-package+xml";
  } else if (extension === "opml") {
    return "text/x-opml";
  } else if (extension === "oprc") {
    return "application/vnd.palm";
  } else if (extension === "opus") {
    return "audio/ogg";
  } else if (extension === "org") {
    return "application/vnd.lotus-organizer";
  } else if (extension === "osf") {
    return "application/vnd.yamaha.openscoreformat";
  } else if (extension === "osfpvg") {
    return "application/vnd.yamaha.openscoreformat.osfpvg+xml";
  } else if (extension === "otc") {
    return "application/vnd.oasis.opendocument.chart-template";
  } else if (extension === "otf") {
    return "font/otf";
  } else if (extension === "otg") {
    return "application/vnd.oasis.opendocument.graphics-template";
  } else if (extension === "oth") {
    return "application/vnd.oasis.opendocument.text-web";
  } else if (extension === "oti") {
    return "application/vnd.oasis.opendocument.image-template";
  } else if (extension === "otp") {
    return "application/vnd.oasis.opendocument.presentation-template";
  } else if (extension === "ots") {
    return "application/vnd.oasis.opendocument.spreadsheet-template";
  } else if (extension === "ott") {
    return "application/vnd.oasis.opendocument.text-template";
  } else if (extension === "oxps") {
    return "application/oxps";
  } else if (extension === "oxt") {
    return "application/vnd.openofficeorg.extension";
  } else if (extension === "p") {
    return "text/x-pascal";
  } else if (extension === "p10") {
    return "application/pkcs10";
  } else if (extension === "p12") {
    return "application/x-pkcs12";
  } else if (extension === "p7b") {
    return "application/x-pkcs7-certificates";
  } else if (extension === "p7c") {
    return "application/pkcs7-mime";
  } else if (extension === "p7m") {
    return "application/pkcs7-mime";
  } else if (extension === "p7r") {
    return "application/x-pkcs7-certreqresp";
  } else if (extension === "p7s") {
    return "application/pkcs7-signature";
  } else if (extension === "p8") {
    return "application/pkcs8";
  } else if (extension === "pas") {
    return "text/x-pascal";
  } else if (extension === "paw") {
    return "application/vnd.pawaafile";
  } else if (extension === "pbd") {
    return "application/vnd.powerbuilder6";
  } else if (extension === "pbm") {
    return "image/x-portable-bitmap";
  } else if (extension === "pcap") {
    return "application/vnd.tcpdump.pcap";
  } else if (extension === "pcf") {
    return "application/x-font-pcf";
  } else if (extension === "pcl") {
    return "application/vnd.hp-pcl";
  } else if (extension === "pclxl") {
    return "application/vnd.hp-pclxl";
  } else if (extension === "pct") {
    return "image/x-pict";
  } else if (extension === "pcurl") {
    return "application/vnd.curl.pcurl";
  } else if (extension === "pcx") {
    return "image/x-pcx";
  } else if (extension === "pdb") {
    return "application/vnd.palm";
  } else if (extension === "pdf") {
    return "application/pdf";
  } else if (extension === "pfa") {
    return "application/x-font-type1";
  } else if (extension === "pfb") {
    return "application/x-font-type1";
  } else if (extension === "pfm") {
    return "application/x-font-type1";
  } else if (extension === "pfr") {
    return "application/font-tdpfr";
  } else if (extension === "pfx") {
    return "application/x-pkcs12";
  } else if (extension === "pgm") {
    return "image/x-portable-graymap";
  } else if (extension === "pgn") {
    return "application/x-chess-pgn";
  } else if (extension === "pgp") {
    return "application/pgp-encrypted";
  } else if (extension === "pic") {
    return "image/x-pict";
  } else if (extension === "pkg") {
    return "application/octet-stream";
  } else if (extension === "pki") {
    return "application/pkixcmp";
  } else if (extension === "pkipath") {
    return "application/pkix-pkipath";
  } else if (extension === "plb") {
    return "application/vnd.3gpp.pic-bw-large";
  } else if (extension === "plc") {
    return "application/vnd.mobius.plc";
  } else if (extension === "plf") {
    return "application/vnd.pocketlearn";
  } else if (extension === "pls") {
    return "application/pls+xml";
  } else if (extension === "pml") {
    return "application/vnd.ctc-posml";
  } else if (extension === "png") {
    return "image/png";
  } else if (extension === "pnm") {
    return "image/x-portable-anymap";
  } else if (extension === "portpkg") {
    return "application/vnd.macports.portpkg";
  } else if (extension === "pot") {
    return "application/vnd.ms-powerpoint";
  } else if (extension === "potm") {
    return "application/vnd.ms-powerpoint.template.macroenabled.12";
  } else if (extension === "potx") {
    return "application/vnd.openxmlformats-officedocument.presentationml.template";
  } else if (extension === "ppam") {
    return "application/vnd.ms-powerpoint.addin.macroenabled.12";
  } else if (extension === "ppd") {
    return "application/vnd.cups-ppd";
  } else if (extension === "ppm") {
    return "image/x-portable-pixmap";
  } else if (extension === "pps") {
    return "application/vnd.ms-powerpoint";
  } else if (extension === "ppsm") {
    return "application/vnd.ms-powerpoint.slideshow.macroenabled.12";
  } else if (extension === "ppsx") {
    return "application/vnd.openxmlformats-officedocument.presentationml.slideshow";
  } else if (extension === "ppt") {
    return "application/vnd.ms-powerpoint";
  } else if (extension === "pptm") {
    return "application/vnd.ms-powerpoint.presentation.macroenabled.12";
  } else if (extension === "pptx") {
    return "application/vnd.openxmlformats-officedocument.presentationml.presentation";
  } else if (extension === "pqa") {
    return "application/vnd.palm";
  } else if (extension === "prc") {
    return "application/x-mobipocket-ebook";
  } else if (extension === "pre") {
    return "application/vnd.lotus-freelance";
  } else if (extension === "prf") {
    return "application/pics-rules";
  } else if (extension === "ps") {
    return "application/postscript";
  } else if (extension === "psb") {
    return "application/vnd.3gpp.pic-bw-small";
  } else if (extension === "psd") {
    return "image/vnd.adobe.photoshop";
  } else if (extension === "psf") {
    return "application/x-font-linux-psf";
  } else if (extension === "pskcxml") {
    return "application/pskc+xml";
  } else if (extension === "ptid") {
    return "application/vnd.pvi.ptid1";
  } else if (extension === "pub") {
    return "application/x-mspublisher";
  } else if (extension === "pvb") {
    return "application/vnd.3gpp.pic-bw-var";
  } else if (extension === "pwn") {
    return "application/vnd.3m.post-it-notes";
  } else if (extension === "pya") {
    return "audio/vnd.ms-playready.media.pya";
  } else if (extension === "pyv") {
    return "video/vnd.ms-playready.media.pyv";
  } else if (extension === "qam") {
    return "application/vnd.epson.quickanime";
  } else if (extension === "qbo") {
    return "application/vnd.intu.qbo";
  } else if (extension === "qfx") {
    return "application/vnd.intu.qfx";
  } else if (extension === "qps") {
    return "application/vnd.publishare-delta-tree";
  } else if (extension === "qt") {
    return "video/quicktime";
  } else if (extension === "qwd") {
    return "application/vnd.quark.quarkxpress";
  } else if (extension === "qwt") {
    return "application/vnd.quark.quarkxpress";
  } else if (extension === "qxb") {
    return "application/vnd.quark.quarkxpress";
  } else if (extension === "qxd") {
    return "application/vnd.quark.quarkxpress";
  } else if (extension === "qxl") {
    return "application/vnd.quark.quarkxpress";
  } else if (extension === "qxt") {
    return "application/vnd.quark.quarkxpress";
  } else if (extension === "ra") {
    return "audio/x-pn-realaudio";
  } else if (extension === "ram") {
    return "audio/x-pn-realaudio";
  } else if (extension === "rar") {
    return "application/x-rar-compressed";
  } else if (extension === "ras") {
    return "image/x-cmu-raster";
  } else if (extension === "rcprofile") {
    return "application/vnd.ipunplugged.rcprofile";
  } else if (extension === "rdf") {
    return "application/rdf+xml";
  } else if (extension === "rdz") {
    return "application/vnd.data-vision.rdz";
  } else if (extension === "rep") {
    return "application/vnd.businessobjects";
  } else if (extension === "res") {
    return "application/x-dtbresource+xml";
  } else if (extension === "rgb") {
    return "image/x-rgb";
  } else if (extension === "rif") {
    return "application/reginfo+xml";
  } else if (extension === "rip") {
    return "audio/vnd.rip";
  } else if (extension === "ris") {
    return "application/x-research-info-systems";
  } else if (extension === "rl") {
    return "application/resource-lists+xml";
  } else if (extension === "rlc") {
    return "image/vnd.fujixerox.edmics-rlc";
  } else if (extension === "rld") {
    return "application/resource-lists-diff+xml";
  } else if (extension === "rm") {
    return "application/vnd.rn-realmedia";
  } else if (extension === "rmi") {
    return "audio/midi";
  } else if (extension === "rmp") {
    return "audio/x-pn-realaudio-plugin";
  } else if (extension === "rms") {
    return "application/vnd.jcp.javame.midlet-rms";
  } else if (extension === "rmvb") {
    return "application/vnd.rn-realmedia-vbr";
  } else if (extension === "rnc") {
    return "application/relax-ng-compact-syntax";
  } else if (extension === "roa") {
    return "application/rpki-roa";
  } else if (extension === "roff") {
    return "text/troff";
  } else if (extension === "rp9") {
    return "application/vnd.cloanto.rp9";
  } else if (extension === "rpss") {
    return "application/vnd.nokia.radio-presets";
  } else if (extension === "rpst") {
    return "application/vnd.nokia.radio-preset";
  } else if (extension === "rq") {
    return "application/sparql-query";
  } else if (extension === "rs") {
    return "application/rls-services+xml";
  } else if (extension === "rsd") {
    return "application/rsd+xml";
  } else if (extension === "rss") {
    return "application/rss+xml";
  } else if (extension === "rtf") {
    return "application/rtf";
  } else if (extension === "rtx") {
    return "text/richtext";
  } else if (extension === "s") {
    return "text/x-asm";
  } else if (extension === "s3m") {
    return "audio/s3m";
  } else if (extension === "saf") {
    return "application/vnd.yamaha.smaf-audio";
  } else if (extension === "sbml") {
    return "application/sbml+xml";
  } else if (extension === "sc") {
    return "application/vnd.ibm.secure-container";
  } else if (extension === "scd") {
    return "application/x-msschedule";
  } else if (extension === "scm") {
    return "application/vnd.lotus-screencam";
  } else if (extension === "scq") {
    return "application/scvp-cv-request";
  } else if (extension === "scs") {
    return "application/scvp-cv-response";
  } else if (extension === "scurl") {
    return "text/vnd.curl.scurl";
  } else if (extension === "sda") {
    return "application/vnd.stardivision.draw";
  } else if (extension === "sdc") {
    return "application/vnd.stardivision.calc";
  } else if (extension === "sdd") {
    return "application/vnd.stardivision.impress";
  } else if (extension === "sdkd") {
    return "application/vnd.solent.sdkm+xml";
  } else if (extension === "sdkm") {
    return "application/vnd.solent.sdkm+xml";
  } else if (extension === "sdp") {
    return "application/sdp";
  } else if (extension === "sdw") {
    return "application/vnd.stardivision.writer";
  } else if (extension === "see") {
    return "application/vnd.seemail";
  } else if (extension === "seed") {
    return "application/vnd.fdsn.seed";
  } else if (extension === "sema") {
    return "application/vnd.sema";
  } else if (extension === "semd") {
    return "application/vnd.semd";
  } else if (extension === "semf") {
    return "application/vnd.semf";
  } else if (extension === "ser") {
    return "application/java-serialized-object";
  } else if (extension === "setpay") {
    return "application/set-payment-initiation";
  } else if (extension === "setreg") {
    return "application/set-registration-initiation";
  } else if (extension === "sfd-hdstx") {
    return "application/vnd.hydrostatix.sof-data";
  } else if (extension === "sfs") {
    return "application/vnd.spotfire.sfs";
  } else if (extension === "sfv") {
    return "text/x-sfv";
  } else if (extension === "sgi") {
    return "image/sgi";
  } else if (extension === "sgl") {
    return "application/vnd.stardivision.writer-global";
  } else if (extension === "sgm") {
    return "text/sgml";
  } else if (extension === "sgml") {
    return "text/sgml";
  } else if (extension === "sh") {
    return "application/x-sh";
  } else if (extension === "shar") {
    return "application/x-shar";
  } else if (extension === "shf") {
    return "application/shf+xml";
  } else if (extension === "sid") {
    return "image/x-mrsid-image";
  } else if (extension === "sig") {
    return "application/pgp-signature";
  } else if (extension === "sil") {
    return "audio/silk";
  } else if (extension === "silo") {
    return "model/mesh";
  } else if (extension === "sis") {
    return "application/vnd.symbian.install";
  } else if (extension === "sisx") {
    return "application/vnd.symbian.install";
  } else if (extension === "sit") {
    return "application/x-stuffit";
  } else if (extension === "sitx") {
    return "application/x-stuffitx";
  } else if (extension === "skd") {
    return "application/vnd.koan";
  } else if (extension === "skm") {
    return "application/vnd.koan";
  } else if (extension === "skp") {
    return "application/vnd.koan";
  } else if (extension === "skt") {
    return "application/vnd.koan";
  } else if (extension === "sldm") {
    return "application/vnd.ms-powerpoint.slide.macroenabled.12";
  } else if (extension === "sldx") {
    return "application/vnd.openxmlformats-officedocument.presentationml.slide";
  } else if (extension === "slt") {
    return "application/vnd.epson.salt";
  } else if (extension === "sm") {
    return "application/vnd.stepmania.stepchart";
  } else if (extension === "smf") {
    return "application/vnd.stardivision.math";
  } else if (extension === "smi") {
    return "application/smil+xml";
  } else if (extension === "smil") {
    return "application/smil+xml";
  } else if (extension === "smv") {
    return "video/x-smv";
  } else if (extension === "smzip") {
    return "application/vnd.stepmania.package";
  } else if (extension === "snd") {
    return "audio/basic";
  } else if (extension === "snf") {
    return "application/x-font-snf";
  } else if (extension === "so") {
    return "application/octet-stream";
  } else if (extension === "spc") {
    return "application/x-pkcs7-certificates";
  } else if (extension === "spf") {
    return "application/vnd.yamaha.smaf-phrase";
  } else if (extension === "spl") {
    return "application/x-futuresplash";
  } else if (extension === "spot") {
    return "text/vnd.in3d.spot";
  } else if (extension === "spp") {
    return "application/scvp-vp-response";
  } else if (extension === "spq") {
    return "application/scvp-vp-request";
  } else if (extension === "spx") {
    return "audio/ogg";
  } else if (extension === "sql") {
    return "application/x-sql";
  } else if (extension === "src") {
    return "application/x-wais-source";
  } else if (extension === "srt") {
    return "application/x-subrip";
  } else if (extension === "sru") {
    return "application/sru+xml";
  } else if (extension === "srx") {
    return "application/sparql-results+xml";
  } else if (extension === "ssdl") {
    return "application/ssdl+xml";
  } else if (extension === "sse") {
    return "application/vnd.kodak-descriptor";
  } else if (extension === "ssf") {
    return "application/vnd.epson.ssf";
  } else if (extension === "ssml") {
    return "application/ssml+xml";
  } else if (extension === "st") {
    return "application/vnd.sailingtracker.track";
  } else if (extension === "stc") {
    return "application/vnd.sun.xml.calc.template";
  } else if (extension === "std") {
    return "application/vnd.sun.xml.draw.template";
  } else if (extension === "stf") {
    return "application/vnd.wt.stf";
  } else if (extension === "sti") {
    return "application/vnd.sun.xml.impress.template";
  } else if (extension === "stk") {
    return "application/hyperstudio";
  } else if (extension === "stl") {
    return "application/vnd.ms-pki.stl";
  } else if (extension === "str") {
    return "application/vnd.pg.format";
  } else if (extension === "stw") {
    return "application/vnd.sun.xml.writer.template";
  } else if (extension === "sub") {
    return "image/vnd.dvb.subtitle";
  } else if (extension === "sus") {
    return "application/vnd.sus-calendar";
  } else if (extension === "susp") {
    return "application/vnd.sus-calendar";
  } else if (extension === "sv4cpio") {
    return "application/x-sv4cpio";
  } else if (extension === "sv4crc") {
    return "application/x-sv4crc";
  } else if (extension === "svc") {
    return "application/vnd.dvb.service";
  } else if (extension === "svd") {
    return "application/vnd.svd";
  } else if (extension === "svg") {
    return "image/svg+xml";
  } else if (extension === "svgz") {
    return "image/svg+xml";
  } else if (extension === "swa") {
    return "application/x-director";
  } else if (extension === "swf") {
    return "application/x-shockwave-flash";
  } else if (extension === "swi") {
    return "application/vnd.aristanetworks.swi";
  } else if (extension === "sxc") {
    return "application/vnd.sun.xml.calc";
  } else if (extension === "sxd") {
    return "application/vnd.sun.xml.draw";
  } else if (extension === "sxg") {
    return "application/vnd.sun.xml.writer.global";
  } else if (extension === "sxi") {
    return "application/vnd.sun.xml.impress";
  } else if (extension === "sxm") {
    return "application/vnd.sun.xml.math";
  } else if (extension === "sxw") {
    return "application/vnd.sun.xml.writer";
  } else if (extension === "t") {
    return "text/troff";
  } else if (extension === "t3") {
    return "application/x-t3vm-image";
  } else if (extension === "taglet") {
    return "application/vnd.mynfc";
  } else if (extension === "tao") {
    return "application/vnd.tao.intent-module-archive";
  } else if (extension === "tar") {
    return "application/x-tar";
  } else if (extension === "tcap") {
    return "application/vnd.3gpp2.tcap";
  } else if (extension === "tcl") {
    return "application/x-tcl";
  } else if (extension === "teacher") {
    return "application/vnd.smart.teacher";
  } else if (extension === "tei") {
    return "application/tei+xml";
  } else if (extension === "teicorpus") {
    return "application/tei+xml";
  } else if (extension === "tex") {
    return "application/x-tex";
  } else if (extension === "texi") {
    return "application/x-texinfo";
  } else if (extension === "texinfo") {
    return "application/x-texinfo";
  } else if (extension === "text") {
    return "text/plain";
  } else if (extension === "tfi") {
    return "application/thraud+xml";
  } else if (extension === "tfm") {
    return "application/x-tex-tfm";
  } else if (extension === "tga") {
    return "image/x-tga";
  } else if (extension === "thmx") {
    return "application/vnd.ms-officetheme";
  } else if (extension === "tif") {
    return "image/tiff";
  } else if (extension === "tiff") {
    return "image/tiff";
  } else if (extension === "tmo") {
    return "application/vnd.tmobile-livetv";
  } else if (extension === "torrent") {
    return "application/x-bittorrent";
  } else if (extension === "tpl") {
    return "application/vnd.groove-tool-template";
  } else if (extension === "tpt") {
    return "application/vnd.trid.tpt";
  } else if (extension === "tr") {
    return "text/troff";
  } else if (extension === "tra") {
    return "application/vnd.trueapp";
  } else if (extension === "trm") {
    return "application/x-msterminal";
  } else if (extension === "ts") {
    return "video/mp2t";
  } else if (extension === "tsd") {
    return "application/timestamped-data";
  } else if (extension === "tsv") {
    return "text/tab-separated-values";
  } else if (extension === "ttc") {
    return "font/collection";
  } else if (extension === "ttf") {
    return "font/ttf";
  } else if (extension === "ttl") {
    return "text/turtle";
  } else if (extension === "twd") {
    return "application/vnd.simtech-mindmapper";
  } else if (extension === "twds") {
    return "application/vnd.simtech-mindmapper";
  } else if (extension === "txd") {
    return "application/vnd.genomatix.tuxedo";
  } else if (extension === "txf") {
    return "application/vnd.mobius.txf";
  } else if (extension === "txt") {
    return "text/plain";
  } else if (extension === "u32") {
    return "application/x-authorware-bin";
  } else if (extension === "udeb") {
    return "application/x-debian-package";
  } else if (extension === "ufd") {
    return "application/vnd.ufdl";
  } else if (extension === "ufdl") {
    return "application/vnd.ufdl";
  } else if (extension === "ulx") {
    return "application/x-glulx";
  } else if (extension === "umj") {
    return "application/vnd.umajin";
  } else if (extension === "unityweb") {
    return "application/vnd.unity";
  } else if (extension === "uoml") {
    return "application/vnd.uoml+xml";
  } else if (extension === "uri") {
    return "text/uri-list";
  } else if (extension === "uris") {
    return "text/uri-list";
  } else if (extension === "urls") {
    return "text/uri-list";
  } else if (extension === "ustar") {
    return "application/x-ustar";
  } else if (extension === "utz") {
    return "application/vnd.uiq.theme";
  } else if (extension === "uu") {
    return "text/x-uuencode";
  } else if (extension === "uva") {
    return "audio/vnd.dece.audio";
  } else if (extension === "uvd") {
    return "application/vnd.dece.data";
  } else if (extension === "uvf") {
    return "application/vnd.dece.data";
  } else if (extension === "uvg") {
    return "image/vnd.dece.graphic";
  } else if (extension === "uvh") {
    return "video/vnd.dece.hd";
  } else if (extension === "uvi") {
    return "image/vnd.dece.graphic";
  } else if (extension === "uvm") {
    return "video/vnd.dece.mobile";
  } else if (extension === "uvp") {
    return "video/vnd.dece.pd";
  } else if (extension === "uvs") {
    return "video/vnd.dece.sd";
  } else if (extension === "uvt") {
    return "application/vnd.dece.ttml+xml";
  } else if (extension === "uvu") {
    return "video/vnd.uvvu.mp4";
  } else if (extension === "uvv") {
    return "video/vnd.dece.video";
  } else if (extension === "uvva") {
    return "audio/vnd.dece.audio";
  } else if (extension === "uvvd") {
    return "application/vnd.dece.data";
  } else if (extension === "uvvf") {
    return "application/vnd.dece.data";
  } else if (extension === "uvvg") {
    return "image/vnd.dece.graphic";
  } else if (extension === "uvvh") {
    return "video/vnd.dece.hd";
  } else if (extension === "uvvi") {
    return "image/vnd.dece.graphic";
  } else if (extension === "uvvm") {
    return "video/vnd.dece.mobile";
  } else if (extension === "uvvp") {
    return "video/vnd.dece.pd";
  } else if (extension === "uvvs") {
    return "video/vnd.dece.sd";
  } else if (extension === "uvvt") {
    return "application/vnd.dece.ttml+xml";
  } else if (extension === "uvvu") {
    return "video/vnd.uvvu.mp4";
  } else if (extension === "uvvv") {
    return "video/vnd.dece.video";
  } else if (extension === "uvvx") {
    return "application/vnd.dece.unspecified";
  } else if (extension === "uvvz") {
    return "application/vnd.dece.zip";
  } else if (extension === "uvx") {
    return "application/vnd.dece.unspecified";
  } else if (extension === "uvz") {
    return "application/vnd.dece.zip";
  } else if (extension === "vcard") {
    return "text/vcard";
  } else if (extension === "vcd") {
    return "application/x-cdlink";
  } else if (extension === "vcf") {
    return "text/x-vcard";
  } else if (extension === "vcg") {
    return "application/vnd.groove-vcard";
  } else if (extension === "vcs") {
    return "text/x-vcalendar";
  } else if (extension === "vcx") {
    return "application/vnd.vcx";
  } else if (extension === "vis") {
    return "application/vnd.visionary";
  } else if (extension === "viv") {
    return "video/vnd.vivo";
  } else if (extension === "vob") {
    return "video/x-ms-vob";
  } else if (extension === "vor") {
    return "application/vnd.stardivision.writer";
  } else if (extension === "vox") {
    return "application/x-authorware-bin";
  } else if (extension === "vrml") {
    return "model/vrml";
  } else if (extension === "vsd") {
    return "application/vnd.visio";
  } else if (extension === "vsf") {
    return "application/vnd.vsf";
  } else if (extension === "vss") {
    return "application/vnd.visio";
  } else if (extension === "vst") {
    return "application/vnd.visio";
  } else if (extension === "vsw") {
    return "application/vnd.visio";
  } else if (extension === "vtu") {
    return "model/vnd.vtu";
  } else if (extension === "vxml") {
    return "application/voicexml+xml";
  } else if (extension === "w3d") {
    return "application/x-director";
  } else if (extension === "wad") {
    return "application/x-doom";
  } else if (extension === "wav") {
    return "audio/x-wav";
  } else if (extension === "wasm") {
    return "application/wasm";
  } else if (extension === "wax") {
    return "audio/x-ms-wax";
  } else if (extension === "wbmp") {
    return "image/vnd.wap.wbmp";
  } else if (extension === "wbs") {
    return "application/vnd.criticaltools.wbs+xml";
  } else if (extension === "wbxml") {
    return "application/vnd.wap.wbxml";
  } else if (extension === "wcm") {
    return "application/vnd.ms-works";
  } else if (extension === "wdb") {
    return "application/vnd.ms-works";
  } else if (extension === "wdp") {
    return "image/vnd.ms-photo";
  } else if (extension === "weba") {
    return "audio/webm";
  } else if (extension === "webm") {
    return "video/webm";
  } else if (extension === "webp") {
    return "image/webp";
  } else if (extension === "wg") {
    return "application/vnd.pmi.widget";
  } else if (extension === "wgt") {
    return "application/widget";
  } else if (extension === "wks") {
    return "application/vnd.ms-works";
  } else if (extension === "wm") {
    return "video/x-ms-wm";
  } else if (extension === "wma") {
    return "audio/x-ms-wma";
  } else if (extension === "wmd") {
    return "application/x-ms-wmd";
  } else if (extension === "wmf") {
    return "application/x-msmetafile";
  } else if (extension === "wml") {
    return "text/vnd.wap.wml";
  } else if (extension === "wmlc") {
    return "application/vnd.wap.wmlc";
  } else if (extension === "wmls") {
    return "text/vnd.wap.wmlscript";
  } else if (extension === "wmlsc") {
    return "application/vnd.wap.wmlscriptc";
  } else if (extension === "wmv") {
    return "video/x-ms-wmv";
  } else if (extension === "wmx") {
    return "video/x-ms-wmx";
  } else if (extension === "wmz") {
    return "application/x-msmetafile";
  } else if (extension === "woff") {
    return "font/woff";
  } else if (extension === "woff2") {
    return "font/woff2";
  } else if (extension === "wpd") {
    return "application/vnd.wordperfect";
  } else if (extension === "wpl") {
    return "application/vnd.ms-wpl";
  } else if (extension === "wps") {
    return "application/vnd.ms-works";
  } else if (extension === "wqd") {
    return "application/vnd.wqd";
  } else if (extension === "wri") {
    return "application/x-mswrite";
  } else if (extension === "wrl") {
    return "model/vrml";
  } else if (extension === "wsdl") {
    return "application/wsdl+xml";
  } else if (extension === "wspolicy") {
    return "application/wspolicy+xml";
  } else if (extension === "wtb") {
    return "application/vnd.webturbo";
  } else if (extension === "wvx") {
    return "video/x-ms-wvx";
  } else if (extension === "x32") {
    return "application/x-authorware-bin";
  } else if (extension === "x3d") {
    return "model/x3d+xml";
  } else if (extension === "x3db") {
    return "model/x3d+binary";
  } else if (extension === "x3dbz") {
    return "model/x3d+binary";
  } else if (extension === "x3dv") {
    return "model/x3d+vrml";
  } else if (extension === "x3dvz") {
    return "model/x3d+vrml";
  } else if (extension === "x3dz") {
    return "model/x3d+xml";
  } else if (extension === "xaml") {
    return "application/xaml+xml";
  } else if (extension === "xap") {
    return "application/x-silverlight-app";
  } else if (extension === "xar") {
    return "application/vnd.xara";
  } else if (extension === "xbap") {
    return "application/x-ms-xbap";
  } else if (extension === "xbd") {
    return "application/vnd.fujixerox.docuworks.binder";
  } else if (extension === "xbm") {
    return "image/x-xbitmap";
  } else if (extension === "xdf") {
    return "application/xcap-diff+xml";
  } else if (extension === "xdm") {
    return "application/vnd.syncml.dm+xml";
  } else if (extension === "xdp") {
    return "application/vnd.adobe.xdp+xml";
  } else if (extension === "xdssc") {
    return "application/dssc+xml";
  } else if (extension === "xdw") {
    return "application/vnd.fujixerox.docuworks";
  } else if (extension === "xenc") {
    return "application/xenc+xml";
  } else if (extension === "xer") {
    return "application/patch-ops-error+xml";
  } else if (extension === "xfdf") {
    return "application/vnd.adobe.xfdf";
  } else if (extension === "xfdl") {
    return "application/vnd.xfdl";
  } else if (extension === "xht") {
    return "application/xhtml+xml";
  } else if (extension === "xhtml") {
    return "application/xhtml+xml";
  } else if (extension === "xhvml") {
    return "application/xv+xml";
  } else if (extension === "xif") {
    return "image/vnd.xiff";
  } else if (extension === "xla") {
    return "application/vnd.ms-excel";
  } else if (extension === "xlam") {
    return "application/vnd.ms-excel.addin.macroenabled.12";
  } else if (extension === "xlc") {
    return "application/vnd.ms-excel";
  } else if (extension === "xlf") {
    return "application/x-xliff+xml";
  } else if (extension === "xlm") {
    return "application/vnd.ms-excel";
  } else if (extension === "xls") {
    return "application/vnd.ms-excel";
  } else if (extension === "xlsb") {
    return "application/vnd.ms-excel.sheet.binary.macroenabled.12";
  } else if (extension === "xlsm") {
    return "application/vnd.ms-excel.sheet.macroenabled.12";
  } else if (extension === "xlsx") {
    return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  } else if (extension === "xlt") {
    return "application/vnd.ms-excel";
  } else if (extension === "xltm") {
    return "application/vnd.ms-excel.template.macroenabled.12";
  } else if (extension === "xltx") {
    return "application/vnd.openxmlformats-officedocument.spreadsheetml.template";
  } else if (extension === "xlw") {
    return "application/vnd.ms-excel";
  } else if (extension === "xm") {
    return "audio/xm";
  } else if (extension === "xml") {
    return "application/xml";
  } else if (extension === "xo") {
    return "application/vnd.olpc-sugar";
  } else if (extension === "xop") {
    return "application/xop+xml";
  } else if (extension === "xpi") {
    return "application/x-xpinstall";
  } else if (extension === "xpl") {
    return "application/xproc+xml";
  } else if (extension === "xpm") {
    return "image/x-xpixmap";
  } else if (extension === "xpr") {
    return "application/vnd.is-xpr";
  } else if (extension === "xps") {
    return "application/vnd.ms-xpsdocument";
  } else if (extension === "xpw") {
    return "application/vnd.intercon.formnet";
  } else if (extension === "xpx") {
    return "application/vnd.intercon.formnet";
  } else if (extension === "xsl") {
    return "application/xml";
  } else if (extension === "xslt") {
    return "application/xslt+xml";
  } else if (extension === "xsm") {
    return "application/vnd.syncml+xml";
  } else if (extension === "xspf") {
    return "application/xspf+xml";
  } else if (extension === "xul") {
    return "application/vnd.mozilla.xul+xml";
  } else if (extension === "xvm") {
    return "application/xv+xml";
  } else if (extension === "xvml") {
    return "application/xv+xml";
  } else if (extension === "xwd") {
    return "image/x-xwindowdump";
  } else if (extension === "xyz") {
    return "chemical/x-xyz";
  } else if (extension === "xz") {
    return "application/x-xz";
  } else if (extension === "yang") {
    return "application/yang";
  } else if (extension === "yin") {
    return "application/yin+xml";
  } else if (extension === "z1") {
    return "application/x-zmachine";
  } else if (extension === "z2") {
    return "application/x-zmachine";
  } else if (extension === "z3") {
    return "application/x-zmachine";
  } else if (extension === "z4") {
    return "application/x-zmachine";
  } else if (extension === "z5") {
    return "application/x-zmachine";
  } else if (extension === "z6") {
    return "application/x-zmachine";
  } else if (extension === "z7") {
    return "application/x-zmachine";
  } else if (extension === "z8") {
    return "application/x-zmachine";
  } else if (extension === "zaz") {
    return "application/vnd.zzazz.deck+xml";
  } else if (extension === "zip") {
    return "application/zip";
  } else if (extension === "zir") {
    return "application/vnd.zul";
  } else if (extension === "zirz") {
    return "application/vnd.zul";
  } else if (extension === "zmm") {
    return "application/vnd.handheld-entertainment+xml";
  } else {
    return "application/octet-stream";
  }
}

export function mime_type_to_extensions(mime_type) {
  if (mime_type === "application/andrew-inset") {
    return listPrepend("ez", $List$Empty$const);
  } else if (mime_type === "application/applixware") {
    return listPrepend("aw", $List$Empty$const);
  } else if (mime_type === "application/atom+xml") {
    return listPrepend("atom", $List$Empty$const);
  } else if (mime_type === "application/atomcat+xml") {
    return listPrepend("atomcat", $List$Empty$const);
  } else if (mime_type === "application/atomsvc+xml") {
    return listPrepend("atomsvc", $List$Empty$const);
  } else if (mime_type === "application/ccxml+xml") {
    return listPrepend("ccxml", $List$Empty$const);
  } else if (mime_type === "application/cdmi-capability") {
    return listPrepend("cdmia", $List$Empty$const);
  } else if (mime_type === "application/cdmi-container") {
    return listPrepend("cdmic", $List$Empty$const);
  } else if (mime_type === "application/cdmi-domain") {
    return listPrepend("cdmid", $List$Empty$const);
  } else if (mime_type === "application/cdmi-object") {
    return listPrepend("cdmio", $List$Empty$const);
  } else if (mime_type === "application/cdmi-queue") {
    return listPrepend("cdmiq", $List$Empty$const);
  } else if (mime_type === "application/cu-seeme") {
    return listPrepend("cu", $List$Empty$const);
  } else if (mime_type === "application/davmount+xml") {
    return listPrepend("davmount", $List$Empty$const);
  } else if (mime_type === "application/docbook+xml") {
    return listPrepend("dbk", $List$Empty$const);
  } else if (mime_type === "application/dssc+der") {
    return listPrepend("dssc", $List$Empty$const);
  } else if (mime_type === "application/dssc+xml") {
    return listPrepend("xdssc", $List$Empty$const);
  } else if (mime_type === "application/ecmascript") {
    return listPrepend("ecma", $List$Empty$const);
  } else if (mime_type === "application/emma+xml") {
    return listPrepend("emma", $List$Empty$const);
  } else if (mime_type === "application/epub+zip") {
    return listPrepend("epub", $List$Empty$const);
  } else if (mime_type === "application/exi") {
    return listPrepend("exi", $List$Empty$const);
  } else if (mime_type === "application/font-tdpfr") {
    return listPrepend("pfr", $List$Empty$const);
  } else if (mime_type === "application/gml+xml") {
    return listPrepend("gml", $List$Empty$const);
  } else if (mime_type === "application/gpx+xml") {
    return listPrepend("gpx", $List$Empty$const);
  } else if (mime_type === "application/gxf") {
    return listPrepend("gxf", $List$Empty$const);
  } else if (mime_type === "application/hyperstudio") {
    return listPrepend("stk", $List$Empty$const);
  } else if (mime_type === "application/inkml+xml") {
    return listPrepend("ink", listPrepend("inkml", $List$Empty$const));
  } else if (mime_type === "application/ipfix") {
    return listPrepend("ipfix", $List$Empty$const);
  } else if (mime_type === "application/java-archive") {
    return listPrepend("jar", $List$Empty$const);
  } else if (mime_type === "application/java-serialized-object") {
    return listPrepend("ser", $List$Empty$const);
  } else if (mime_type === "application/java-vm") {
    return listPrepend("class", $List$Empty$const);
  } else if (mime_type === "application/javascript") {
    return listPrepend("js", listPrepend("mjs", $List$Empty$const));
  } else if (mime_type === "application/json") {
    return listPrepend("json", $List$Empty$const);
  } else if (mime_type === "application/jsonml+json") {
    return listPrepend("jsonml", $List$Empty$const);
  } else if (mime_type === "application/lost+xml") {
    return listPrepend("lostxml", $List$Empty$const);
  } else if (mime_type === "application/mac-binhex40") {
    return listPrepend("hqx", $List$Empty$const);
  } else if (mime_type === "application/mac-compactpro") {
    return listPrepend("cpt", $List$Empty$const);
  } else if (mime_type === "application/mads+xml") {
    return listPrepend("mads", $List$Empty$const);
  } else if (mime_type === "application/marc") {
    return listPrepend("mrc", $List$Empty$const);
  } else if (mime_type === "application/marcxml+xml") {
    return listPrepend("mrcx", $List$Empty$const);
  } else if (mime_type === "application/mathematica") {
    return listPrepend(
      "ma",
      listPrepend("nb", listPrepend("mb", $List$Empty$const)),
    );
  } else if (mime_type === "application/mathml+xml") {
    return listPrepend("mathml", $List$Empty$const);
  } else if (mime_type === "application/mbox") {
    return listPrepend("mbox", $List$Empty$const);
  } else if (mime_type === "application/mediaservercontrol+xml") {
    return listPrepend("mscml", $List$Empty$const);
  } else if (mime_type === "application/metalink+xml") {
    return listPrepend("metalink", $List$Empty$const);
  } else if (mime_type === "application/metalink4+xml") {
    return listPrepend("meta4", $List$Empty$const);
  } else if (mime_type === "application/mets+xml") {
    return listPrepend("mets", $List$Empty$const);
  } else if (mime_type === "application/mods+xml") {
    return listPrepend("mods", $List$Empty$const);
  } else if (mime_type === "application/mp21") {
    return listPrepend("m21", listPrepend("mp21", $List$Empty$const));
  } else if (mime_type === "application/mp4") {
    return listPrepend("mp4s", $List$Empty$const);
  } else if (mime_type === "application/msword") {
    return listPrepend("doc", listPrepend("dot", $List$Empty$const));
  } else if (mime_type === "application/mxf") {
    return listPrepend("mxf", $List$Empty$const);
  } else if (mime_type === "application/octet-stream") {
    return toList([
      "bin",
      "dms",
      "lrf",
      "mar",
      "so",
      "dist",
      "distz",
      "pkg",
      "bpk",
      "dump",
      "elc",
      "deploy",
    ]);
  } else if (mime_type === "application/oda") {
    return listPrepend("oda", $List$Empty$const);
  } else if (mime_type === "application/oebps-package+xml") {
    return listPrepend("opf", $List$Empty$const);
  } else if (mime_type === "application/ogg") {
    return listPrepend("ogx", $List$Empty$const);
  } else if (mime_type === "application/omdoc+xml") {
    return listPrepend("omdoc", $List$Empty$const);
  } else if (mime_type === "application/onenote") {
    return listPrepend(
      "onetoc",
      listPrepend(
        "onetoc2",
        listPrepend("onetmp", listPrepend("onepkg", $List$Empty$const)),
      ),
    );
  } else if (mime_type === "application/oxps") {
    return listPrepend("oxps", $List$Empty$const);
  } else if (mime_type === "application/patch-ops-error+xml") {
    return listPrepend("xer", $List$Empty$const);
  } else if (mime_type === "application/pdf") {
    return listPrepend("pdf", $List$Empty$const);
  } else if (mime_type === "application/pgp-encrypted") {
    return listPrepend("pgp", $List$Empty$const);
  } else if (mime_type === "application/pgp-signature") {
    return listPrepend("asc", listPrepend("sig", $List$Empty$const));
  } else if (mime_type === "application/pics-rules") {
    return listPrepend("prf", $List$Empty$const);
  } else if (mime_type === "application/pkcs10") {
    return listPrepend("p10", $List$Empty$const);
  } else if (mime_type === "application/pkcs7-mime") {
    return listPrepend("p7m", listPrepend("p7c", $List$Empty$const));
  } else if (mime_type === "application/pkcs7-signature") {
    return listPrepend("p7s", $List$Empty$const);
  } else if (mime_type === "application/pkcs8") {
    return listPrepend("p8", $List$Empty$const);
  } else if (mime_type === "application/pkix-attr-cert") {
    return listPrepend("ac", $List$Empty$const);
  } else if (mime_type === "application/pkix-cert") {
    return listPrepend("cer", $List$Empty$const);
  } else if (mime_type === "application/pkix-crl") {
    return listPrepend("crl", $List$Empty$const);
  } else if (mime_type === "application/pkix-pkipath") {
    return listPrepend("pkipath", $List$Empty$const);
  } else if (mime_type === "application/pkixcmp") {
    return listPrepend("pki", $List$Empty$const);
  } else if (mime_type === "application/pls+xml") {
    return listPrepend("pls", $List$Empty$const);
  } else if (mime_type === "application/postscript") {
    return listPrepend(
      "ai",
      listPrepend("eps", listPrepend("ps", $List$Empty$const)),
    );
  } else if (mime_type === "application/prs.cww") {
    return listPrepend("cww", $List$Empty$const);
  } else if (mime_type === "application/pskc+xml") {
    return listPrepend("pskcxml", $List$Empty$const);
  } else if (mime_type === "application/rdf+xml") {
    return listPrepend("rdf", $List$Empty$const);
  } else if (mime_type === "application/reginfo+xml") {
    return listPrepend("rif", $List$Empty$const);
  } else if (mime_type === "application/relax-ng-compact-syntax") {
    return listPrepend("rnc", $List$Empty$const);
  } else if (mime_type === "application/resource-lists+xml") {
    return listPrepend("rl", $List$Empty$const);
  } else if (mime_type === "application/resource-lists-diff+xml") {
    return listPrepend("rld", $List$Empty$const);
  } else if (mime_type === "application/rls-services+xml") {
    return listPrepend("rs", $List$Empty$const);
  } else if (mime_type === "application/rpki-ghostbusters") {
    return listPrepend("gbr", $List$Empty$const);
  } else if (mime_type === "application/rpki-manifest") {
    return listPrepend("mft", $List$Empty$const);
  } else if (mime_type === "application/rpki-roa") {
    return listPrepend("roa", $List$Empty$const);
  } else if (mime_type === "application/rsd+xml") {
    return listPrepend("rsd", $List$Empty$const);
  } else if (mime_type === "application/rss+xml") {
    return listPrepend("rss", $List$Empty$const);
  } else if (mime_type === "application/rtf") {
    return listPrepend("rtf", $List$Empty$const);
  } else if (mime_type === "application/sbml+xml") {
    return listPrepend("sbml", $List$Empty$const);
  } else if (mime_type === "application/scvp-cv-request") {
    return listPrepend("scq", $List$Empty$const);
  } else if (mime_type === "application/scvp-cv-response") {
    return listPrepend("scs", $List$Empty$const);
  } else if (mime_type === "application/scvp-vp-request") {
    return listPrepend("spq", $List$Empty$const);
  } else if (mime_type === "application/scvp-vp-response") {
    return listPrepend("spp", $List$Empty$const);
  } else if (mime_type === "application/sdp") {
    return listPrepend("sdp", $List$Empty$const);
  } else if (mime_type === "application/set-payment-initiation") {
    return listPrepend("setpay", $List$Empty$const);
  } else if (mime_type === "application/set-registration-initiation") {
    return listPrepend("setreg", $List$Empty$const);
  } else if (mime_type === "application/shf+xml") {
    return listPrepend("shf", $List$Empty$const);
  } else if (mime_type === "application/smil+xml") {
    return listPrepend("smi", listPrepend("smil", $List$Empty$const));
  } else if (mime_type === "application/sparql-query") {
    return listPrepend("rq", $List$Empty$const);
  } else if (mime_type === "application/sparql-results+xml") {
    return listPrepend("srx", $List$Empty$const);
  } else if (mime_type === "application/srgs") {
    return listPrepend("gram", $List$Empty$const);
  } else if (mime_type === "application/srgs+xml") {
    return listPrepend("grxml", $List$Empty$const);
  } else if (mime_type === "application/sru+xml") {
    return listPrepend("sru", $List$Empty$const);
  } else if (mime_type === "application/ssdl+xml") {
    return listPrepend("ssdl", $List$Empty$const);
  } else if (mime_type === "application/ssml+xml") {
    return listPrepend("ssml", $List$Empty$const);
  } else if (mime_type === "application/tei+xml") {
    return listPrepend("tei", listPrepend("teicorpus", $List$Empty$const));
  } else if (mime_type === "application/thraud+xml") {
    return listPrepend("tfi", $List$Empty$const);
  } else if (mime_type === "application/timestamped-data") {
    return listPrepend("tsd", $List$Empty$const);
  } else if (mime_type === "application/vnd.3gpp.pic-bw-large") {
    return listPrepend("plb", $List$Empty$const);
  } else if (mime_type === "application/vnd.3gpp.pic-bw-small") {
    return listPrepend("psb", $List$Empty$const);
  } else if (mime_type === "application/vnd.3gpp.pic-bw-var") {
    return listPrepend("pvb", $List$Empty$const);
  } else if (mime_type === "application/vnd.3gpp2.tcap") {
    return listPrepend("tcap", $List$Empty$const);
  } else if (mime_type === "application/vnd.3m.post-it-notes") {
    return listPrepend("pwn", $List$Empty$const);
  } else if (mime_type === "application/vnd.accpac.simply.aso") {
    return listPrepend("aso", $List$Empty$const);
  } else if (mime_type === "application/vnd.accpac.simply.imp") {
    return listPrepend("imp", $List$Empty$const);
  } else if (mime_type === "application/vnd.acucobol") {
    return listPrepend("acu", $List$Empty$const);
  } else if (mime_type === "application/vnd.acucorp") {
    return listPrepend("atc", listPrepend("acutc", $List$Empty$const));
  } else if (
    mime_type === "application/vnd.adobe.air-application-installer-package+zip"
  ) {
    return listPrepend("air", $List$Empty$const);
  } else if (mime_type === "application/vnd.adobe.formscentral.fcdt") {
    return listPrepend("fcdt", $List$Empty$const);
  } else if (mime_type === "application/vnd.adobe.fxp") {
    return listPrepend("fxp", listPrepend("fxpl", $List$Empty$const));
  } else if (mime_type === "application/vnd.adobe.xdp+xml") {
    return listPrepend("xdp", $List$Empty$const);
  } else if (mime_type === "application/vnd.adobe.xfdf") {
    return listPrepend("xfdf", $List$Empty$const);
  } else if (mime_type === "application/vnd.ahead.space") {
    return listPrepend("ahead", $List$Empty$const);
  } else if (mime_type === "application/vnd.airzip.filesecure.azf") {
    return listPrepend("azf", $List$Empty$const);
  } else if (mime_type === "application/vnd.airzip.filesecure.azs") {
    return listPrepend("azs", $List$Empty$const);
  } else if (mime_type === "application/vnd.amazon.ebook") {
    return listPrepend("azw", $List$Empty$const);
  } else if (mime_type === "application/vnd.americandynamics.acc") {
    return listPrepend("acc", $List$Empty$const);
  } else if (mime_type === "application/vnd.amiga.ami") {
    return listPrepend("ami", $List$Empty$const);
  } else if (mime_type === "application/vnd.android.package-archive") {
    return listPrepend("apk", $List$Empty$const);
  } else if (
    mime_type === "application/vnd.anser-web-certificate-issue-initiation"
  ) {
    return listPrepend("cii", $List$Empty$const);
  } else if (mime_type === "application/vnd.anser-web-funds-transfer-initiation") {
    return listPrepend("fti", $List$Empty$const);
  } else if (mime_type === "application/vnd.antix.game-component") {
    return listPrepend("atx", $List$Empty$const);
  } else if (mime_type === "application/vnd.apple.installer+xml") {
    return listPrepend("mpkg", $List$Empty$const);
  } else if (mime_type === "application/vnd.apple.mpegurl") {
    return listPrepend("m3u8", $List$Empty$const);
  } else if (mime_type === "application/vnd.aristanetworks.swi") {
    return listPrepend("swi", $List$Empty$const);
  } else if (mime_type === "application/vnd.astraea-software.iota") {
    return listPrepend("iota", $List$Empty$const);
  } else if (mime_type === "application/vnd.audiograph") {
    return listPrepend("aep", $List$Empty$const);
  } else if (mime_type === "application/vnd.blueice.multipass") {
    return listPrepend("mpm", $List$Empty$const);
  } else if (mime_type === "application/vnd.bmi") {
    return listPrepend("bmi", $List$Empty$const);
  } else if (mime_type === "application/vnd.businessobjects") {
    return listPrepend("rep", $List$Empty$const);
  } else if (mime_type === "application/vnd.chemdraw+xml") {
    return listPrepend("cdxml", $List$Empty$const);
  } else if (mime_type === "application/vnd.chipnuts.karaoke-mmd") {
    return listPrepend("mmd", $List$Empty$const);
  } else if (mime_type === "application/vnd.cinderella") {
    return listPrepend("cdy", $List$Empty$const);
  } else if (mime_type === "application/vnd.claymore") {
    return listPrepend("cla", $List$Empty$const);
  } else if (mime_type === "application/vnd.cloanto.rp9") {
    return listPrepend("rp9", $List$Empty$const);
  } else if (mime_type === "application/vnd.clonk.c4group") {
    return listPrepend(
      "c4g",
      listPrepend(
        "c4d",
        listPrepend(
          "c4f",
          listPrepend("c4p", listPrepend("c4u", $List$Empty$const)),
        ),
      ),
    );
  } else if (mime_type === "application/vnd.cluetrust.cartomobile-config") {
    return listPrepend("c11amc", $List$Empty$const);
  } else if (mime_type === "application/vnd.cluetrust.cartomobile-config-pkg") {
    return listPrepend("c11amz", $List$Empty$const);
  } else if (mime_type === "application/vnd.commonspace") {
    return listPrepend("csp", $List$Empty$const);
  } else if (mime_type === "application/vnd.contact.cmsg") {
    return listPrepend("cdbcmsg", $List$Empty$const);
  } else if (mime_type === "application/vnd.cosmocaller") {
    return listPrepend("cmc", $List$Empty$const);
  } else if (mime_type === "application/vnd.crick.clicker") {
    return listPrepend("clkx", $List$Empty$const);
  } else if (mime_type === "application/vnd.crick.clicker.keyboard") {
    return listPrepend("clkk", $List$Empty$const);
  } else if (mime_type === "application/vnd.crick.clicker.palette") {
    return listPrepend("clkp", $List$Empty$const);
  } else if (mime_type === "application/vnd.crick.clicker.template") {
    return listPrepend("clkt", $List$Empty$const);
  } else if (mime_type === "application/vnd.crick.clicker.wordbank") {
    return listPrepend("clkw", $List$Empty$const);
  } else if (mime_type === "application/vnd.criticaltools.wbs+xml") {
    return listPrepend("wbs", $List$Empty$const);
  } else if (mime_type === "application/vnd.ctc-posml") {
    return listPrepend("pml", $List$Empty$const);
  } else if (mime_type === "application/vnd.cups-ppd") {
    return listPrepend("ppd", $List$Empty$const);
  } else if (mime_type === "application/vnd.curl.car") {
    return listPrepend("car", $List$Empty$const);
  } else if (mime_type === "application/vnd.curl.pcurl") {
    return listPrepend("pcurl", $List$Empty$const);
  } else if (mime_type === "application/vnd.dart") {
    return listPrepend("dart", $List$Empty$const);
  } else if (mime_type === "application/vnd.data-vision.rdz") {
    return listPrepend("rdz", $List$Empty$const);
  } else if (mime_type === "application/vnd.dece.data") {
    return listPrepend(
      "uvf",
      listPrepend(
        "uvvf",
        listPrepend("uvd", listPrepend("uvvd", $List$Empty$const)),
      ),
    );
  } else if (mime_type === "application/vnd.dece.ttml+xml") {
    return listPrepend("uvt", listPrepend("uvvt", $List$Empty$const));
  } else if (mime_type === "application/vnd.dece.unspecified") {
    return listPrepend("uvx", listPrepend("uvvx", $List$Empty$const));
  } else if (mime_type === "application/vnd.dece.zip") {
    return listPrepend("uvz", listPrepend("uvvz", $List$Empty$const));
  } else if (mime_type === "application/vnd.denovo.fcselayout-link") {
    return listPrepend("fe_launch", $List$Empty$const);
  } else if (mime_type === "application/vnd.dna") {
    return listPrepend("dna", $List$Empty$const);
  } else if (mime_type === "application/vnd.dolby.mlp") {
    return listPrepend("mlp", $List$Empty$const);
  } else if (mime_type === "application/vnd.dpgraph") {
    return listPrepend("dpg", $List$Empty$const);
  } else if (mime_type === "application/vnd.dreamfactory") {
    return listPrepend("dfac", $List$Empty$const);
  } else if (mime_type === "application/vnd.ds-keypoint") {
    return listPrepend("kpxx", $List$Empty$const);
  } else if (mime_type === "application/vnd.dvb.ait") {
    return listPrepend("ait", $List$Empty$const);
  } else if (mime_type === "application/vnd.dvb.service") {
    return listPrepend("svc", $List$Empty$const);
  } else if (mime_type === "application/vnd.dynageo") {
    return listPrepend("geo", $List$Empty$const);
  } else if (mime_type === "application/vnd.ecowin.chart") {
    return listPrepend("mag", $List$Empty$const);
  } else if (mime_type === "application/vnd.enliven") {
    return listPrepend("nml", $List$Empty$const);
  } else if (mime_type === "application/vnd.epson.esf") {
    return listPrepend("esf", $List$Empty$const);
  } else if (mime_type === "application/vnd.epson.msf") {
    return listPrepend("msf", $List$Empty$const);
  } else if (mime_type === "application/vnd.epson.quickanime") {
    return listPrepend("qam", $List$Empty$const);
  } else if (mime_type === "application/vnd.epson.salt") {
    return listPrepend("slt", $List$Empty$const);
  } else if (mime_type === "application/vnd.epson.ssf") {
    return listPrepend("ssf", $List$Empty$const);
  } else if (mime_type === "application/vnd.eszigno3+xml") {
    return listPrepend("es3", listPrepend("et3", $List$Empty$const));
  } else if (mime_type === "application/vnd.ezpix-album") {
    return listPrepend("ez2", $List$Empty$const);
  } else if (mime_type === "application/vnd.ezpix-package") {
    return listPrepend("ez3", $List$Empty$const);
  } else if (mime_type === "application/vnd.fdf") {
    return listPrepend("fdf", $List$Empty$const);
  } else if (mime_type === "application/vnd.fdsn.mseed") {
    return listPrepend("mseed", $List$Empty$const);
  } else if (mime_type === "application/vnd.fdsn.seed") {
    return listPrepend("seed", listPrepend("dataless", $List$Empty$const));
  } else if (mime_type === "application/vnd.flographit") {
    return listPrepend("gph", $List$Empty$const);
  } else if (mime_type === "application/vnd.fluxtime.clip") {
    return listPrepend("ftc", $List$Empty$const);
  } else if (mime_type === "application/vnd.framemaker") {
    return listPrepend(
      "fm",
      listPrepend(
        "frame",
        listPrepend("maker", listPrepend("book", $List$Empty$const)),
      ),
    );
  } else if (mime_type === "application/vnd.frogans.fnc") {
    return listPrepend("fnc", $List$Empty$const);
  } else if (mime_type === "application/vnd.frogans.ltf") {
    return listPrepend("ltf", $List$Empty$const);
  } else if (mime_type === "application/vnd.fsc.weblaunch") {
    return listPrepend("fsc", $List$Empty$const);
  } else if (mime_type === "application/vnd.fujitsu.oasys") {
    return listPrepend("oas", $List$Empty$const);
  } else if (mime_type === "application/vnd.fujitsu.oasys2") {
    return listPrepend("oa2", $List$Empty$const);
  } else if (mime_type === "application/vnd.fujitsu.oasys3") {
    return listPrepend("oa3", $List$Empty$const);
  } else if (mime_type === "application/vnd.fujitsu.oasysgp") {
    return listPrepend("fg5", $List$Empty$const);
  } else if (mime_type === "application/vnd.fujitsu.oasysprs") {
    return listPrepend("bh2", $List$Empty$const);
  } else if (mime_type === "application/vnd.fujixerox.ddd") {
    return listPrepend("ddd", $List$Empty$const);
  } else if (mime_type === "application/vnd.fujixerox.docuworks") {
    return listPrepend("xdw", $List$Empty$const);
  } else if (mime_type === "application/vnd.fujixerox.docuworks.binder") {
    return listPrepend("xbd", $List$Empty$const);
  } else if (mime_type === "application/vnd.fuzzysheet") {
    return listPrepend("fzs", $List$Empty$const);
  } else if (mime_type === "application/vnd.genomatix.tuxedo") {
    return listPrepend("txd", $List$Empty$const);
  } else if (mime_type === "application/vnd.geogebra.file") {
    return listPrepend("ggb", $List$Empty$const);
  } else if (mime_type === "application/vnd.geogebra.slides") {
    return listPrepend("ggs", $List$Empty$const);
  } else if (mime_type === "application/vnd.geogebra.tool") {
    return listPrepend("ggt", $List$Empty$const);
  } else if (mime_type === "application/vnd.geometry-explorer") {
    return listPrepend("gex", listPrepend("gre", $List$Empty$const));
  } else if (mime_type === "application/vnd.geonext") {
    return listPrepend("gxt", $List$Empty$const);
  } else if (mime_type === "application/vnd.geoplan") {
    return listPrepend("g2w", $List$Empty$const);
  } else if (mime_type === "application/vnd.geospace") {
    return listPrepend("g3w", $List$Empty$const);
  } else if (mime_type === "application/vnd.gmx") {
    return listPrepend("gmx", $List$Empty$const);
  } else if (mime_type === "application/vnd.google-earth.kml+xml") {
    return listPrepend("kml", $List$Empty$const);
  } else if (mime_type === "application/vnd.google-earth.kmz") {
    return listPrepend("kmz", $List$Empty$const);
  } else if (mime_type === "application/vnd.grafeq") {
    return listPrepend("gqf", listPrepend("gqs", $List$Empty$const));
  } else if (mime_type === "application/vnd.groove-account") {
    return listPrepend("gac", $List$Empty$const);
  } else if (mime_type === "application/vnd.groove-help") {
    return listPrepend("ghf", $List$Empty$const);
  } else if (mime_type === "application/vnd.groove-identity-message") {
    return listPrepend("gim", $List$Empty$const);
  } else if (mime_type === "application/vnd.groove-injector") {
    return listPrepend("grv", $List$Empty$const);
  } else if (mime_type === "application/vnd.groove-tool-message") {
    return listPrepend("gtm", $List$Empty$const);
  } else if (mime_type === "application/vnd.groove-tool-template") {
    return listPrepend("tpl", $List$Empty$const);
  } else if (mime_type === "application/vnd.groove-vcard") {
    return listPrepend("vcg", $List$Empty$const);
  } else if (mime_type === "application/vnd.hal+xml") {
    return listPrepend("hal", $List$Empty$const);
  } else if (mime_type === "application/vnd.handheld-entertainment+xml") {
    return listPrepend("zmm", $List$Empty$const);
  } else if (mime_type === "application/vnd.hbci") {
    return listPrepend("hbci", $List$Empty$const);
  } else if (mime_type === "application/vnd.hhe.lesson-player") {
    return listPrepend("les", $List$Empty$const);
  } else if (mime_type === "application/vnd.hp-hpgl") {
    return listPrepend("hpgl", $List$Empty$const);
  } else if (mime_type === "application/vnd.hp-hpid") {
    return listPrepend("hpid", $List$Empty$const);
  } else if (mime_type === "application/vnd.hp-hps") {
    return listPrepend("hps", $List$Empty$const);
  } else if (mime_type === "application/vnd.hp-jlyt") {
    return listPrepend("jlt", $List$Empty$const);
  } else if (mime_type === "application/vnd.hp-pcl") {
    return listPrepend("pcl", $List$Empty$const);
  } else if (mime_type === "application/vnd.hp-pclxl") {
    return listPrepend("pclxl", $List$Empty$const);
  } else if (mime_type === "application/vnd.hydrostatix.sof-data") {
    return listPrepend("sfd-hdstx", $List$Empty$const);
  } else if (mime_type === "application/vnd.ibm.minipay") {
    return listPrepend("mpy", $List$Empty$const);
  } else if (mime_type === "application/vnd.ibm.modcap") {
    return listPrepend(
      "afp",
      listPrepend("listafp", listPrepend("list3820", $List$Empty$const)),
    );
  } else if (mime_type === "application/vnd.ibm.rights-management") {
    return listPrepend("irm", $List$Empty$const);
  } else if (mime_type === "application/vnd.ibm.secure-container") {
    return listPrepend("sc", $List$Empty$const);
  } else if (mime_type === "application/vnd.iccprofile") {
    return listPrepend("icc", listPrepend("icm", $List$Empty$const));
  } else if (mime_type === "application/vnd.igloader") {
    return listPrepend("igl", $List$Empty$const);
  } else if (mime_type === "application/vnd.immervision-ivp") {
    return listPrepend("ivp", $List$Empty$const);
  } else if (mime_type === "application/vnd.immervision-ivu") {
    return listPrepend("ivu", $List$Empty$const);
  } else if (mime_type === "application/vnd.insors.igm") {
    return listPrepend("igm", $List$Empty$const);
  } else if (mime_type === "application/vnd.intercon.formnet") {
    return listPrepend("xpw", listPrepend("xpx", $List$Empty$const));
  } else if (mime_type === "application/vnd.intergeo") {
    return listPrepend("i2g", $List$Empty$const);
  } else if (mime_type === "application/vnd.intu.qbo") {
    return listPrepend("qbo", $List$Empty$const);
  } else if (mime_type === "application/vnd.intu.qfx") {
    return listPrepend("qfx", $List$Empty$const);
  } else if (mime_type === "application/vnd.ipunplugged.rcprofile") {
    return listPrepend("rcprofile", $List$Empty$const);
  } else if (mime_type === "application/vnd.irepository.package+xml") {
    return listPrepend("irp", $List$Empty$const);
  } else if (mime_type === "application/vnd.is-xpr") {
    return listPrepend("xpr", $List$Empty$const);
  } else if (mime_type === "application/vnd.isac.fcs") {
    return listPrepend("fcs", $List$Empty$const);
  } else if (mime_type === "application/vnd.jam") {
    return listPrepend("jam", $List$Empty$const);
  } else if (mime_type === "application/vnd.jcp.javame.midlet-rms") {
    return listPrepend("rms", $List$Empty$const);
  } else if (mime_type === "application/vnd.jisp") {
    return listPrepend("jisp", $List$Empty$const);
  } else if (mime_type === "application/vnd.joost.joda-archive") {
    return listPrepend("joda", $List$Empty$const);
  } else if (mime_type === "application/vnd.kahootz") {
    return listPrepend("ktz", listPrepend("ktr", $List$Empty$const));
  } else if (mime_type === "application/vnd.kde.karbon") {
    return listPrepend("karbon", $List$Empty$const);
  } else if (mime_type === "application/vnd.kde.kchart") {
    return listPrepend("chrt", $List$Empty$const);
  } else if (mime_type === "application/vnd.kde.kformula") {
    return listPrepend("kfo", $List$Empty$const);
  } else if (mime_type === "application/vnd.kde.kivio") {
    return listPrepend("flw", $List$Empty$const);
  } else if (mime_type === "application/vnd.kde.kontour") {
    return listPrepend("kon", $List$Empty$const);
  } else if (mime_type === "application/vnd.kde.kpresenter") {
    return listPrepend("kpr", listPrepend("kpt", $List$Empty$const));
  } else if (mime_type === "application/vnd.kde.kspread") {
    return listPrepend("ksp", $List$Empty$const);
  } else if (mime_type === "application/vnd.kde.kword") {
    return listPrepend("kwd", listPrepend("kwt", $List$Empty$const));
  } else if (mime_type === "application/vnd.kenameaapp") {
    return listPrepend("htke", $List$Empty$const);
  } else if (mime_type === "application/vnd.kidspiration") {
    return listPrepend("kia", $List$Empty$const);
  } else if (mime_type === "application/vnd.kinar") {
    return listPrepend("kne", listPrepend("knp", $List$Empty$const));
  } else if (mime_type === "application/vnd.koan") {
    return listPrepend(
      "skp",
      listPrepend(
        "skd",
        listPrepend("skt", listPrepend("skm", $List$Empty$const)),
      ),
    );
  } else if (mime_type === "application/vnd.kodak-descriptor") {
    return listPrepend("sse", $List$Empty$const);
  } else if (mime_type === "application/vnd.las.las+xml") {
    return listPrepend("lasxml", $List$Empty$const);
  } else if (mime_type === "application/vnd.llamagraphics.life-balance.desktop") {
    return listPrepend("lbd", $List$Empty$const);
  } else if (
    mime_type === "application/vnd.llamagraphics.life-balance.exchange+xml"
  ) {
    return listPrepend("lbe", $List$Empty$const);
  } else if (mime_type === "application/vnd.lotus-1-2-3") {
    return listPrepend("123", $List$Empty$const);
  } else if (mime_type === "application/vnd.lotus-approach") {
    return listPrepend("apr", $List$Empty$const);
  } else if (mime_type === "application/vnd.lotus-freelance") {
    return listPrepend("pre", $List$Empty$const);
  } else if (mime_type === "application/vnd.lotus-notes") {
    return listPrepend("nsf", $List$Empty$const);
  } else if (mime_type === "application/vnd.lotus-organizer") {
    return listPrepend("org", $List$Empty$const);
  } else if (mime_type === "application/vnd.lotus-screencam") {
    return listPrepend("scm", $List$Empty$const);
  } else if (mime_type === "application/vnd.lotus-wordpro") {
    return listPrepend("lwp", $List$Empty$const);
  } else if (mime_type === "application/vnd.macports.portpkg") {
    return listPrepend("portpkg", $List$Empty$const);
  } else if (mime_type === "application/vnd.mcd") {
    return listPrepend("mcd", $List$Empty$const);
  } else if (mime_type === "application/vnd.medcalcdata") {
    return listPrepend("mc1", $List$Empty$const);
  } else if (mime_type === "application/vnd.mediastation.cdkey") {
    return listPrepend("cdkey", $List$Empty$const);
  } else if (mime_type === "application/vnd.mfer") {
    return listPrepend("mwf", $List$Empty$const);
  } else if (mime_type === "application/vnd.mfmp") {
    return listPrepend("mfm", $List$Empty$const);
  } else if (mime_type === "application/vnd.micrografx.flo") {
    return listPrepend("flo", $List$Empty$const);
  } else if (mime_type === "application/vnd.micrografx.igx") {
    return listPrepend("igx", $List$Empty$const);
  } else if (mime_type === "application/vnd.mif") {
    return listPrepend("mif", $List$Empty$const);
  } else if (mime_type === "application/vnd.mobius.daf") {
    return listPrepend("daf", $List$Empty$const);
  } else if (mime_type === "application/vnd.mobius.dis") {
    return listPrepend("dis", $List$Empty$const);
  } else if (mime_type === "application/vnd.mobius.mbk") {
    return listPrepend("mbk", $List$Empty$const);
  } else if (mime_type === "application/vnd.mobius.mqy") {
    return listPrepend("mqy", $List$Empty$const);
  } else if (mime_type === "application/vnd.mobius.msl") {
    return listPrepend("msl", $List$Empty$const);
  } else if (mime_type === "application/vnd.mobius.plc") {
    return listPrepend("plc", $List$Empty$const);
  } else if (mime_type === "application/vnd.mobius.txf") {
    return listPrepend("txf", $List$Empty$const);
  } else if (mime_type === "application/vnd.mophun.application") {
    return listPrepend("mpn", $List$Empty$const);
  } else if (mime_type === "application/vnd.mophun.certificate") {
    return listPrepend("mpc", $List$Empty$const);
  } else if (mime_type === "application/vnd.mozilla.xul+xml") {
    return listPrepend("xul", $List$Empty$const);
  } else if (mime_type === "application/vnd.ms-artgalry") {
    return listPrepend("cil", $List$Empty$const);
  } else if (mime_type === "application/vnd.ms-cab-compressed") {
    return listPrepend("cab", $List$Empty$const);
  } else if (mime_type === "application/vnd.ms-excel") {
    return listPrepend(
      "xls",
      listPrepend(
        "xlm",
        listPrepend(
          "xla",
          listPrepend(
            "xlc",
            listPrepend("xlt", listPrepend("xlw", $List$Empty$const)),
          ),
        ),
      ),
    );
  } else if (mime_type === "application/vnd.ms-excel.addin.macroenabled.12") {
    return listPrepend("xlam", $List$Empty$const);
  } else if (
    mime_type === "application/vnd.ms-excel.sheet.binary.macroenabled.12"
  ) {
    return listPrepend("xlsb", $List$Empty$const);
  } else if (mime_type === "application/vnd.ms-excel.sheet.macroenabled.12") {
    return listPrepend("xlsm", $List$Empty$const);
  } else if (mime_type === "application/vnd.ms-excel.template.macroenabled.12") {
    return listPrepend("xltm", $List$Empty$const);
  } else if (mime_type === "application/vnd.ms-fontobject") {
    return listPrepend("eot", $List$Empty$const);
  } else if (mime_type === "application/vnd.ms-htmlhelp") {
    return listPrepend("chm", $List$Empty$const);
  } else if (mime_type === "application/vnd.ms-ims") {
    return listPrepend("ims", $List$Empty$const);
  } else if (mime_type === "application/vnd.ms-lrm") {
    return listPrepend("lrm", $List$Empty$const);
  } else if (mime_type === "application/vnd.ms-officetheme") {
    return listPrepend("thmx", $List$Empty$const);
  } else if (mime_type === "application/vnd.ms-pki.seccat") {
    return listPrepend("cat", $List$Empty$const);
  } else if (mime_type === "application/vnd.ms-pki.stl") {
    return listPrepend("stl", $List$Empty$const);
  } else if (mime_type === "application/vnd.ms-powerpoint") {
    return listPrepend(
      "ppt",
      listPrepend("pps", listPrepend("pot", $List$Empty$const)),
    );
  } else if (mime_type === "application/vnd.ms-powerpoint.addin.macroenabled.12") {
    return listPrepend("ppam", $List$Empty$const);
  } else if (
    mime_type === "application/vnd.ms-powerpoint.presentation.macroenabled.12"
  ) {
    return listPrepend("pptm", $List$Empty$const);
  } else if (mime_type === "application/vnd.ms-powerpoint.slide.macroenabled.12") {
    return listPrepend("sldm", $List$Empty$const);
  } else if (
    mime_type === "application/vnd.ms-powerpoint.slideshow.macroenabled.12"
  ) {
    return listPrepend("ppsm", $List$Empty$const);
  } else if (
    mime_type === "application/vnd.ms-powerpoint.template.macroenabled.12"
  ) {
    return listPrepend("potm", $List$Empty$const);
  } else if (mime_type === "application/vnd.ms-project") {
    return listPrepend("mpp", listPrepend("mpt", $List$Empty$const));
  } else if (mime_type === "application/vnd.ms-word.document.macroenabled.12") {
    return listPrepend("docm", $List$Empty$const);
  } else if (mime_type === "application/vnd.ms-word.template.macroenabled.12") {
    return listPrepend("dotm", $List$Empty$const);
  } else if (mime_type === "application/vnd.ms-works") {
    return listPrepend(
      "wps",
      listPrepend(
        "wks",
        listPrepend("wcm", listPrepend("wdb", $List$Empty$const)),
      ),
    );
  } else if (mime_type === "application/vnd.ms-wpl") {
    return listPrepend("wpl", $List$Empty$const);
  } else if (mime_type === "application/vnd.ms-xpsdocument") {
    return listPrepend("xps", $List$Empty$const);
  } else if (mime_type === "application/vnd.mseq") {
    return listPrepend("mseq", $List$Empty$const);
  } else if (mime_type === "application/vnd.musician") {
    return listPrepend("mus", $List$Empty$const);
  } else if (mime_type === "application/vnd.muvee.style") {
    return listPrepend("msty", $List$Empty$const);
  } else if (mime_type === "application/vnd.mynfc") {
    return listPrepend("taglet", $List$Empty$const);
  } else if (mime_type === "application/vnd.neurolanguage.nlu") {
    return listPrepend("nlu", $List$Empty$const);
  } else if (mime_type === "application/vnd.nitf") {
    return listPrepend("ntf", listPrepend("nitf", $List$Empty$const));
  } else if (mime_type === "application/vnd.noblenet-directory") {
    return listPrepend("nnd", $List$Empty$const);
  } else if (mime_type === "application/vnd.noblenet-sealer") {
    return listPrepend("nns", $List$Empty$const);
  } else if (mime_type === "application/vnd.noblenet-web") {
    return listPrepend("nnw", $List$Empty$const);
  } else if (mime_type === "application/vnd.nokia.n-gage.data") {
    return listPrepend("ngdat", $List$Empty$const);
  } else if (mime_type === "application/vnd.nokia.n-gage.symbian.install") {
    return listPrepend("n-gage", $List$Empty$const);
  } else if (mime_type === "application/vnd.nokia.radio-preset") {
    return listPrepend("rpst", $List$Empty$const);
  } else if (mime_type === "application/vnd.nokia.radio-presets") {
    return listPrepend("rpss", $List$Empty$const);
  } else if (mime_type === "application/vnd.novadigm.edm") {
    return listPrepend("edm", $List$Empty$const);
  } else if (mime_type === "application/vnd.novadigm.edx") {
    return listPrepend("edx", $List$Empty$const);
  } else if (mime_type === "application/vnd.novadigm.ext") {
    return listPrepend("ext", $List$Empty$const);
  } else if (mime_type === "application/vnd.oasis.opendocument.chart") {
    return listPrepend("odc", $List$Empty$const);
  } else if (mime_type === "application/vnd.oasis.opendocument.chart-template") {
    return listPrepend("otc", $List$Empty$const);
  } else if (mime_type === "application/vnd.oasis.opendocument.database") {
    return listPrepend("odb", $List$Empty$const);
  } else if (mime_type === "application/vnd.oasis.opendocument.formula") {
    return listPrepend("odf", $List$Empty$const);
  } else if (mime_type === "application/vnd.oasis.opendocument.formula-template") {
    return listPrepend("odft", $List$Empty$const);
  } else if (mime_type === "application/vnd.oasis.opendocument.graphics") {
    return listPrepend("odg", $List$Empty$const);
  } else if (
    mime_type === "application/vnd.oasis.opendocument.graphics-template"
  ) {
    return listPrepend("otg", $List$Empty$const);
  } else if (mime_type === "application/vnd.oasis.opendocument.image") {
    return listPrepend("odi", $List$Empty$const);
  } else if (mime_type === "application/vnd.oasis.opendocument.image-template") {
    return listPrepend("oti", $List$Empty$const);
  } else if (mime_type === "application/vnd.oasis.opendocument.presentation") {
    return listPrepend("odp", $List$Empty$const);
  } else if (
    mime_type === "application/vnd.oasis.opendocument.presentation-template"
  ) {
    return listPrepend("otp", $List$Empty$const);
  } else if (mime_type === "application/vnd.oasis.opendocument.spreadsheet") {
    return listPrepend("ods", $List$Empty$const);
  } else if (
    mime_type === "application/vnd.oasis.opendocument.spreadsheet-template"
  ) {
    return listPrepend("ots", $List$Empty$const);
  } else if (mime_type === "application/vnd.oasis.opendocument.text") {
    return listPrepend("odt", $List$Empty$const);
  } else if (mime_type === "application/vnd.oasis.opendocument.text-master") {
    return listPrepend("odm", $List$Empty$const);
  } else if (mime_type === "application/vnd.oasis.opendocument.text-template") {
    return listPrepend("ott", $List$Empty$const);
  } else if (mime_type === "application/vnd.oasis.opendocument.text-web") {
    return listPrepend("oth", $List$Empty$const);
  } else if (mime_type === "application/vnd.olpc-sugar") {
    return listPrepend("xo", $List$Empty$const);
  } else if (mime_type === "application/vnd.oma.dd2+xml") {
    return listPrepend("dd2", $List$Empty$const);
  } else if (mime_type === "application/vnd.openofficeorg.extension") {
    return listPrepend("oxt", $List$Empty$const);
  } else if (
    mime_type === "application/vnd.openxmlformats-officedocument.presentationml.presentation"
  ) {
    return listPrepend("pptx", $List$Empty$const);
  } else if (
    mime_type === "application/vnd.openxmlformats-officedocument.presentationml.slide"
  ) {
    return listPrepend("sldx", $List$Empty$const);
  } else if (
    mime_type === "application/vnd.openxmlformats-officedocument.presentationml.slideshow"
  ) {
    return listPrepend("ppsx", $List$Empty$const);
  } else if (
    mime_type === "application/vnd.openxmlformats-officedocument.presentationml.template"
  ) {
    return listPrepend("potx", $List$Empty$const);
  } else if (
    mime_type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  ) {
    return listPrepend("xlsx", $List$Empty$const);
  } else if (
    mime_type === "application/vnd.openxmlformats-officedocument.spreadsheetml.template"
  ) {
    return listPrepend("xltx", $List$Empty$const);
  } else if (
    mime_type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    return listPrepend("docx", $List$Empty$const);
  } else if (
    mime_type === "application/vnd.openxmlformats-officedocument.wordprocessingml.template"
  ) {
    return listPrepend("dotx", $List$Empty$const);
  } else if (mime_type === "application/vnd.osgeo.mapguide.package") {
    return listPrepend("mgp", $List$Empty$const);
  } else if (mime_type === "application/vnd.osgi.dp") {
    return listPrepend("dp", $List$Empty$const);
  } else if (mime_type === "application/vnd.osgi.subsystem") {
    return listPrepend("esa", $List$Empty$const);
  } else if (mime_type === "application/vnd.palm") {
    return listPrepend(
      "pdb",
      listPrepend("pqa", listPrepend("oprc", $List$Empty$const)),
    );
  } else if (mime_type === "application/vnd.pawaafile") {
    return listPrepend("paw", $List$Empty$const);
  } else if (mime_type === "application/vnd.pg.format") {
    return listPrepend("str", $List$Empty$const);
  } else if (mime_type === "application/vnd.pg.osasli") {
    return listPrepend("ei6", $List$Empty$const);
  } else if (mime_type === "application/vnd.picsel") {
    return listPrepend("efif", $List$Empty$const);
  } else if (mime_type === "application/vnd.pmi.widget") {
    return listPrepend("wg", $List$Empty$const);
  } else if (mime_type === "application/vnd.pocketlearn") {
    return listPrepend("plf", $List$Empty$const);
  } else if (mime_type === "application/vnd.powerbuilder6") {
    return listPrepend("pbd", $List$Empty$const);
  } else if (mime_type === "application/vnd.previewsystems.box") {
    return listPrepend("box", $List$Empty$const);
  } else if (mime_type === "application/vnd.proteus.magazine") {
    return listPrepend("mgz", $List$Empty$const);
  } else if (mime_type === "application/vnd.publishare-delta-tree") {
    return listPrepend("qps", $List$Empty$const);
  } else if (mime_type === "application/vnd.pvi.ptid1") {
    return listPrepend("ptid", $List$Empty$const);
  } else if (mime_type === "application/vnd.quark.quarkxpress") {
    return listPrepend(
      "qxd",
      listPrepend(
        "qxt",
        listPrepend(
          "qwd",
          listPrepend(
            "qwt",
            listPrepend("qxl", listPrepend("qxb", $List$Empty$const)),
          ),
        ),
      ),
    );
  } else if (mime_type === "application/vnd.realvnc.bed") {
    return listPrepend("bed", $List$Empty$const);
  } else if (mime_type === "application/vnd.recordare.musicxml") {
    return listPrepend("mxl", $List$Empty$const);
  } else if (mime_type === "application/vnd.recordare.musicxml+xml") {
    return listPrepend("musicxml", $List$Empty$const);
  } else if (mime_type === "application/vnd.rig.cryptonote") {
    return listPrepend("cryptonote", $List$Empty$const);
  } else if (mime_type === "application/vnd.rim.cod") {
    return listPrepend("cod", $List$Empty$const);
  } else if (mime_type === "application/vnd.rn-realmedia") {
    return listPrepend("rm", $List$Empty$const);
  } else if (mime_type === "application/vnd.rn-realmedia-vbr") {
    return listPrepend("rmvb", $List$Empty$const);
  } else if (mime_type === "application/vnd.route66.link66+xml") {
    return listPrepend("link66", $List$Empty$const);
  } else if (mime_type === "application/vnd.sailingtracker.track") {
    return listPrepend("st", $List$Empty$const);
  } else if (mime_type === "application/vnd.seemail") {
    return listPrepend("see", $List$Empty$const);
  } else if (mime_type === "application/vnd.sema") {
    return listPrepend("sema", $List$Empty$const);
  } else if (mime_type === "application/vnd.semd") {
    return listPrepend("semd", $List$Empty$const);
  } else if (mime_type === "application/vnd.semf") {
    return listPrepend("semf", $List$Empty$const);
  } else if (mime_type === "application/vnd.shana.informed.formdata") {
    return listPrepend("ifm", $List$Empty$const);
  } else if (mime_type === "application/vnd.shana.informed.formtemplate") {
    return listPrepend("itp", $List$Empty$const);
  } else if (mime_type === "application/vnd.shana.informed.interchange") {
    return listPrepend("iif", $List$Empty$const);
  } else if (mime_type === "application/vnd.shana.informed.package") {
    return listPrepend("ipk", $List$Empty$const);
  } else if (mime_type === "application/vnd.simtech-mindmapper") {
    return listPrepend("twd", listPrepend("twds", $List$Empty$const));
  } else if (mime_type === "application/vnd.smaf") {
    return listPrepend("mmf", $List$Empty$const);
  } else if (mime_type === "application/vnd.smart.teacher") {
    return listPrepend("teacher", $List$Empty$const);
  } else if (mime_type === "application/vnd.solent.sdkm+xml") {
    return listPrepend("sdkm", listPrepend("sdkd", $List$Empty$const));
  } else if (mime_type === "application/vnd.spotfire.dxp") {
    return listPrepend("dxp", $List$Empty$const);
  } else if (mime_type === "application/vnd.spotfire.sfs") {
    return listPrepend("sfs", $List$Empty$const);
  } else if (mime_type === "application/vnd.stardivision.calc") {
    return listPrepend("sdc", $List$Empty$const);
  } else if (mime_type === "application/vnd.stardivision.draw") {
    return listPrepend("sda", $List$Empty$const);
  } else if (mime_type === "application/vnd.stardivision.impress") {
    return listPrepend("sdd", $List$Empty$const);
  } else if (mime_type === "application/vnd.stardivision.math") {
    return listPrepend("smf", $List$Empty$const);
  } else if (mime_type === "application/vnd.stardivision.writer") {
    return listPrepend("sdw", listPrepend("vor", $List$Empty$const));
  } else if (mime_type === "application/vnd.stardivision.writer-global") {
    return listPrepend("sgl", $List$Empty$const);
  } else if (mime_type === "application/vnd.stepmania.package") {
    return listPrepend("smzip", $List$Empty$const);
  } else if (mime_type === "application/vnd.stepmania.stepchart") {
    return listPrepend("sm", $List$Empty$const);
  } else if (mime_type === "application/vnd.sun.xml.calc") {
    return listPrepend("sxc", $List$Empty$const);
  } else if (mime_type === "application/vnd.sun.xml.calc.template") {
    return listPrepend("stc", $List$Empty$const);
  } else if (mime_type === "application/vnd.sun.xml.draw") {
    return listPrepend("sxd", $List$Empty$const);
  } else if (mime_type === "application/vnd.sun.xml.draw.template") {
    return listPrepend("std", $List$Empty$const);
  } else if (mime_type === "application/vnd.sun.xml.impress") {
    return listPrepend("sxi", $List$Empty$const);
  } else if (mime_type === "application/vnd.sun.xml.impress.template") {
    return listPrepend("sti", $List$Empty$const);
  } else if (mime_type === "application/vnd.sun.xml.math") {
    return listPrepend("sxm", $List$Empty$const);
  } else if (mime_type === "application/vnd.sun.xml.writer") {
    return listPrepend("sxw", $List$Empty$const);
  } else if (mime_type === "application/vnd.sun.xml.writer.global") {
    return listPrepend("sxg", $List$Empty$const);
  } else if (mime_type === "application/vnd.sun.xml.writer.template") {
    return listPrepend("stw", $List$Empty$const);
  } else if (mime_type === "application/vnd.sus-calendar") {
    return listPrepend("sus", listPrepend("susp", $List$Empty$const));
  } else if (mime_type === "application/vnd.svd") {
    return listPrepend("svd", $List$Empty$const);
  } else if (mime_type === "application/vnd.symbian.install") {
    return listPrepend("sis", listPrepend("sisx", $List$Empty$const));
  } else if (mime_type === "application/vnd.syncml+xml") {
    return listPrepend("xsm", $List$Empty$const);
  } else if (mime_type === "application/vnd.syncml.dm+wbxml") {
    return listPrepend("bdm", $List$Empty$const);
  } else if (mime_type === "application/vnd.syncml.dm+xml") {
    return listPrepend("xdm", $List$Empty$const);
  } else if (mime_type === "application/vnd.tao.intent-module-archive") {
    return listPrepend("tao", $List$Empty$const);
  } else if (mime_type === "application/vnd.tcpdump.pcap") {
    return listPrepend(
      "pcap",
      listPrepend("cap", listPrepend("dmp", $List$Empty$const)),
    );
  } else if (mime_type === "application/vnd.tmobile-livetv") {
    return listPrepend("tmo", $List$Empty$const);
  } else if (mime_type === "application/vnd.trid.tpt") {
    return listPrepend("tpt", $List$Empty$const);
  } else if (mime_type === "application/vnd.triscape.mxs") {
    return listPrepend("mxs", $List$Empty$const);
  } else if (mime_type === "application/vnd.trueapp") {
    return listPrepend("tra", $List$Empty$const);
  } else if (mime_type === "application/vnd.ufdl") {
    return listPrepend("ufd", listPrepend("ufdl", $List$Empty$const));
  } else if (mime_type === "application/vnd.uiq.theme") {
    return listPrepend("utz", $List$Empty$const);
  } else if (mime_type === "application/vnd.umajin") {
    return listPrepend("umj", $List$Empty$const);
  } else if (mime_type === "application/vnd.unity") {
    return listPrepend("unityweb", $List$Empty$const);
  } else if (mime_type === "application/vnd.uoml+xml") {
    return listPrepend("uoml", $List$Empty$const);
  } else if (mime_type === "application/vnd.vcx") {
    return listPrepend("vcx", $List$Empty$const);
  } else if (mime_type === "application/vnd.visio") {
    return listPrepend(
      "vsd",
      listPrepend(
        "vst",
        listPrepend("vss", listPrepend("vsw", $List$Empty$const)),
      ),
    );
  } else if (mime_type === "application/vnd.visionary") {
    return listPrepend("vis", $List$Empty$const);
  } else if (mime_type === "application/vnd.vsf") {
    return listPrepend("vsf", $List$Empty$const);
  } else if (mime_type === "application/vnd.wap.wbxml") {
    return listPrepend("wbxml", $List$Empty$const);
  } else if (mime_type === "application/vnd.wap.wmlc") {
    return listPrepend("wmlc", $List$Empty$const);
  } else if (mime_type === "application/vnd.wap.wmlscriptc") {
    return listPrepend("wmlsc", $List$Empty$const);
  } else if (mime_type === "application/vnd.webturbo") {
    return listPrepend("wtb", $List$Empty$const);
  } else if (mime_type === "application/vnd.wolfram.player") {
    return listPrepend("nbp", $List$Empty$const);
  } else if (mime_type === "application/vnd.wordperfect") {
    return listPrepend("wpd", $List$Empty$const);
  } else if (mime_type === "application/vnd.wqd") {
    return listPrepend("wqd", $List$Empty$const);
  } else if (mime_type === "application/vnd.wt.stf") {
    return listPrepend("stf", $List$Empty$const);
  } else if (mime_type === "application/vnd.xara") {
    return listPrepend("xar", $List$Empty$const);
  } else if (mime_type === "application/vnd.xfdl") {
    return listPrepend("xfdl", $List$Empty$const);
  } else if (mime_type === "application/vnd.yamaha.hv-dic") {
    return listPrepend("hvd", $List$Empty$const);
  } else if (mime_type === "application/vnd.yamaha.hv-script") {
    return listPrepend("hvs", $List$Empty$const);
  } else if (mime_type === "application/vnd.yamaha.hv-voice") {
    return listPrepend("hvp", $List$Empty$const);
  } else if (mime_type === "application/vnd.yamaha.openscoreformat") {
    return listPrepend("osf", $List$Empty$const);
  } else if (mime_type === "application/vnd.yamaha.openscoreformat.osfpvg+xml") {
    return listPrepend("osfpvg", $List$Empty$const);
  } else if (mime_type === "application/vnd.yamaha.smaf-audio") {
    return listPrepend("saf", $List$Empty$const);
  } else if (mime_type === "application/vnd.yamaha.smaf-phrase") {
    return listPrepend("spf", $List$Empty$const);
  } else if (mime_type === "application/vnd.yellowriver-custom-menu") {
    return listPrepend("cmp", $List$Empty$const);
  } else if (mime_type === "application/vnd.zul") {
    return listPrepend("zir", listPrepend("zirz", $List$Empty$const));
  } else if (mime_type === "application/vnd.zzazz.deck+xml") {
    return listPrepend("zaz", $List$Empty$const);
  } else if (mime_type === "application/voicexml+xml") {
    return listPrepend("vxml", $List$Empty$const);
  } else if (mime_type === "application/wasm") {
    return listPrepend("wasm", $List$Empty$const);
  } else if (mime_type === "application/widget") {
    return listPrepend("wgt", $List$Empty$const);
  } else if (mime_type === "application/winhlp") {
    return listPrepend("hlp", $List$Empty$const);
  } else if (mime_type === "application/wsdl+xml") {
    return listPrepend("wsdl", $List$Empty$const);
  } else if (mime_type === "application/wspolicy+xml") {
    return listPrepend("wspolicy", $List$Empty$const);
  } else if (mime_type === "application/x-7z-compressed") {
    return listPrepend("7z", $List$Empty$const);
  } else if (mime_type === "application/x-abiword") {
    return listPrepend("abw", $List$Empty$const);
  } else if (mime_type === "application/x-ace-compressed") {
    return listPrepend("ace", $List$Empty$const);
  } else if (mime_type === "application/x-apple-diskimage") {
    return listPrepend("dmg", $List$Empty$const);
  } else if (mime_type === "application/x-authorware-bin") {
    return listPrepend(
      "aab",
      listPrepend(
        "x32",
        listPrepend("u32", listPrepend("vox", $List$Empty$const)),
      ),
    );
  } else if (mime_type === "application/x-authorware-map") {
    return listPrepend("aam", $List$Empty$const);
  } else if (mime_type === "application/x-authorware-seg") {
    return listPrepend("aas", $List$Empty$const);
  } else if (mime_type === "application/x-bcpio") {
    return listPrepend("bcpio", $List$Empty$const);
  } else if (mime_type === "application/x-bittorrent") {
    return listPrepend("torrent", $List$Empty$const);
  } else if (mime_type === "application/x-blorb") {
    return listPrepend("blb", listPrepend("blorb", $List$Empty$const));
  } else if (mime_type === "application/x-bzip") {
    return listPrepend("bz", $List$Empty$const);
  } else if (mime_type === "application/x-bzip2") {
    return listPrepend("bz2", listPrepend("boz", $List$Empty$const));
  } else if (mime_type === "application/x-cbr") {
    return listPrepend(
      "cbr",
      listPrepend(
        "cba",
        listPrepend(
          "cbt",
          listPrepend("cbz", listPrepend("cb7", $List$Empty$const)),
        ),
      ),
    );
  } else if (mime_type === "application/x-cdlink") {
    return listPrepend("vcd", $List$Empty$const);
  } else if (mime_type === "application/x-cfs-compressed") {
    return listPrepend("cfs", $List$Empty$const);
  } else if (mime_type === "application/x-chat") {
    return listPrepend("chat", $List$Empty$const);
  } else if (mime_type === "application/x-chess-pgn") {
    return listPrepend("pgn", $List$Empty$const);
  } else if (mime_type === "application/x-conference") {
    return listPrepend("nsc", $List$Empty$const);
  } else if (mime_type === "application/x-cpio") {
    return listPrepend("cpio", $List$Empty$const);
  } else if (mime_type === "application/x-csh") {
    return listPrepend("csh", $List$Empty$const);
  } else if (mime_type === "application/x-debian-package") {
    return listPrepend("deb", listPrepend("udeb", $List$Empty$const));
  } else if (mime_type === "application/x-dgc-compressed") {
    return listPrepend("dgc", $List$Empty$const);
  } else if (mime_type === "application/x-director") {
    return listPrepend(
      "dir",
      listPrepend(
        "dcr",
        listPrepend(
          "dxr",
          listPrepend(
            "cst",
            listPrepend(
              "cct",
              listPrepend(
                "cxt",
                listPrepend(
                  "w3d",
                  listPrepend("fgd", listPrepend("swa", $List$Empty$const)),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  } else if (mime_type === "application/x-doom") {
    return listPrepend("wad", $List$Empty$const);
  } else if (mime_type === "application/x-dtbncx+xml") {
    return listPrepend("ncx", $List$Empty$const);
  } else if (mime_type === "application/x-dtbook+xml") {
    return listPrepend("dtb", $List$Empty$const);
  } else if (mime_type === "application/x-dtbresource+xml") {
    return listPrepend("res", $List$Empty$const);
  } else if (mime_type === "application/x-dvi") {
    return listPrepend("dvi", $List$Empty$const);
  } else if (mime_type === "application/x-envoy") {
    return listPrepend("evy", $List$Empty$const);
  } else if (mime_type === "application/x-eva") {
    return listPrepend("eva", $List$Empty$const);
  } else if (mime_type === "application/x-font-bdf") {
    return listPrepend("bdf", $List$Empty$const);
  } else if (mime_type === "application/x-font-ghostscript") {
    return listPrepend("gsf", $List$Empty$const);
  } else if (mime_type === "application/x-font-linux-psf") {
    return listPrepend("psf", $List$Empty$const);
  } else if (mime_type === "application/x-font-pcf") {
    return listPrepend("pcf", $List$Empty$const);
  } else if (mime_type === "application/x-font-snf") {
    return listPrepend("snf", $List$Empty$const);
  } else if (mime_type === "application/x-font-type1") {
    return listPrepend(
      "pfa",
      listPrepend(
        "pfb",
        listPrepend("pfm", listPrepend("afm", $List$Empty$const)),
      ),
    );
  } else if (mime_type === "application/x-freearc") {
    return listPrepend("arc", $List$Empty$const);
  } else if (mime_type === "application/x-futuresplash") {
    return listPrepend("spl", $List$Empty$const);
  } else if (mime_type === "application/x-gca-compressed") {
    return listPrepend("gca", $List$Empty$const);
  } else if (mime_type === "application/x-glulx") {
    return listPrepend("ulx", $List$Empty$const);
  } else if (mime_type === "application/x-gnumeric") {
    return listPrepend("gnumeric", $List$Empty$const);
  } else if (mime_type === "application/x-gramps-xml") {
    return listPrepend("gramps", $List$Empty$const);
  } else if (mime_type === "application/x-gtar") {
    return listPrepend("gtar", $List$Empty$const);
  } else if (mime_type === "application/x-hdf") {
    return listPrepend("hdf", $List$Empty$const);
  } else if (mime_type === "application/x-install-instructions") {
    return listPrepend("install", $List$Empty$const);
  } else if (mime_type === "application/x-iso9660-image") {
    return listPrepend("iso", $List$Empty$const);
  } else if (mime_type === "application/x-java-jnlp-file") {
    return listPrepend("jnlp", $List$Empty$const);
  } else if (mime_type === "application/x-latex") {
    return listPrepend("latex", $List$Empty$const);
  } else if (mime_type === "application/x-lzh-compressed") {
    return listPrepend("lzh", listPrepend("lha", $List$Empty$const));
  } else if (mime_type === "application/x-mie") {
    return listPrepend("mie", $List$Empty$const);
  } else if (mime_type === "application/x-mobipocket-ebook") {
    return listPrepend("prc", listPrepend("mobi", $List$Empty$const));
  } else if (mime_type === "application/x-ms-application") {
    return listPrepend("application", $List$Empty$const);
  } else if (mime_type === "application/x-ms-shortcut") {
    return listPrepend("lnk", $List$Empty$const);
  } else if (mime_type === "application/x-ms-wmd") {
    return listPrepend("wmd", $List$Empty$const);
  } else if (mime_type === "application/x-ms-wmz") {
    return listPrepend("wmz", $List$Empty$const);
  } else if (mime_type === "application/x-ms-xbap") {
    return listPrepend("xbap", $List$Empty$const);
  } else if (mime_type === "application/x-msaccess") {
    return listPrepend("mdb", $List$Empty$const);
  } else if (mime_type === "application/x-msbinder") {
    return listPrepend("obd", $List$Empty$const);
  } else if (mime_type === "application/x-mscardfile") {
    return listPrepend("crd", $List$Empty$const);
  } else if (mime_type === "application/x-msclip") {
    return listPrepend("clp", $List$Empty$const);
  } else if (mime_type === "application/x-msdownload") {
    return listPrepend(
      "exe",
      listPrepend(
        "dll",
        listPrepend(
          "com",
          listPrepend("bat", listPrepend("msi", $List$Empty$const)),
        ),
      ),
    );
  } else if (mime_type === "application/x-msmediaview") {
    return listPrepend(
      "mvb",
      listPrepend("m13", listPrepend("m14", $List$Empty$const)),
    );
  } else if (mime_type === "application/x-msmetafile") {
    return listPrepend(
      "wmf",
      listPrepend(
        "wmz",
        listPrepend("emf", listPrepend("emz", $List$Empty$const)),
      ),
    );
  } else if (mime_type === "application/x-msmoney") {
    return listPrepend("mny", $List$Empty$const);
  } else if (mime_type === "application/x-mspublisher") {
    return listPrepend("pub", $List$Empty$const);
  } else if (mime_type === "application/x-msschedule") {
    return listPrepend("scd", $List$Empty$const);
  } else if (mime_type === "application/x-msterminal") {
    return listPrepend("trm", $List$Empty$const);
  } else if (mime_type === "application/x-mswrite") {
    return listPrepend("wri", $List$Empty$const);
  } else if (mime_type === "application/x-netcdf") {
    return listPrepend("nc", listPrepend("cdf", $List$Empty$const));
  } else if (mime_type === "application/x-nzb") {
    return listPrepend("nzb", $List$Empty$const);
  } else if (mime_type === "application/x-pkcs12") {
    return listPrepend("p12", listPrepend("pfx", $List$Empty$const));
  } else if (mime_type === "application/x-pkcs7-certificates") {
    return listPrepend("p7b", listPrepend("spc", $List$Empty$const));
  } else if (mime_type === "application/x-pkcs7-certreqresp") {
    return listPrepend("p7r", $List$Empty$const);
  } else if (mime_type === "application/x-rar-compressed") {
    return listPrepend("rar", $List$Empty$const);
  } else if (mime_type === "application/x-research-info-systems") {
    return listPrepend("ris", $List$Empty$const);
  } else if (mime_type === "application/x-sh") {
    return listPrepend("sh", $List$Empty$const);
  } else if (mime_type === "application/x-shar") {
    return listPrepend("shar", $List$Empty$const);
  } else if (mime_type === "application/x-shockwave-flash") {
    return listPrepend("swf", $List$Empty$const);
  } else if (mime_type === "application/x-silverlight-app") {
    return listPrepend("xap", $List$Empty$const);
  } else if (mime_type === "application/x-sql") {
    return listPrepend("sql", $List$Empty$const);
  } else if (mime_type === "application/x-stuffit") {
    return listPrepend("sit", $List$Empty$const);
  } else if (mime_type === "application/x-stuffitx") {
    return listPrepend("sitx", $List$Empty$const);
  } else if (mime_type === "application/x-subrip") {
    return listPrepend("srt", $List$Empty$const);
  } else if (mime_type === "application/x-sv4cpio") {
    return listPrepend("sv4cpio", $List$Empty$const);
  } else if (mime_type === "application/x-sv4crc") {
    return listPrepend("sv4crc", $List$Empty$const);
  } else if (mime_type === "application/x-t3vm-image") {
    return listPrepend("t3", $List$Empty$const);
  } else if (mime_type === "application/x-tads") {
    return listPrepend("gam", $List$Empty$const);
  } else if (mime_type === "application/x-tar") {
    return listPrepend("tar", $List$Empty$const);
  } else if (mime_type === "application/x-tcl") {
    return listPrepend("tcl", $List$Empty$const);
  } else if (mime_type === "application/x-tex") {
    return listPrepend("tex", $List$Empty$const);
  } else if (mime_type === "application/x-tex-tfm") {
    return listPrepend("tfm", $List$Empty$const);
  } else if (mime_type === "application/x-texinfo") {
    return listPrepend("texinfo", listPrepend("texi", $List$Empty$const));
  } else if (mime_type === "application/x-tgif") {
    return listPrepend("obj", $List$Empty$const);
  } else if (mime_type === "application/x-ustar") {
    return listPrepend("ustar", $List$Empty$const);
  } else if (mime_type === "application/x-wais-source") {
    return listPrepend("src", $List$Empty$const);
  } else if (mime_type === "application/x-x509-ca-cert") {
    return listPrepend("der", listPrepend("crt", $List$Empty$const));
  } else if (mime_type === "application/x-xfig") {
    return listPrepend("fig", $List$Empty$const);
  } else if (mime_type === "application/x-xliff+xml") {
    return listPrepend("xlf", $List$Empty$const);
  } else if (mime_type === "application/x-xpinstall") {
    return listPrepend("xpi", $List$Empty$const);
  } else if (mime_type === "application/x-xz") {
    return listPrepend("xz", $List$Empty$const);
  } else if (mime_type === "application/x-zmachine") {
    return listPrepend(
      "z1",
      listPrepend(
        "z2",
        listPrepend(
          "z3",
          listPrepend(
            "z4",
            listPrepend(
              "z5",
              listPrepend(
                "z6",
                listPrepend("z7", listPrepend("z8", $List$Empty$const)),
              ),
            ),
          ),
        ),
      ),
    );
  } else if (mime_type === "application/xaml+xml") {
    return listPrepend("xaml", $List$Empty$const);
  } else if (mime_type === "application/xcap-diff+xml") {
    return listPrepend("xdf", $List$Empty$const);
  } else if (mime_type === "application/xenc+xml") {
    return listPrepend("xenc", $List$Empty$const);
  } else if (mime_type === "application/xhtml+xml") {
    return listPrepend("xhtml", listPrepend("xht", $List$Empty$const));
  } else if (mime_type === "application/xml") {
    return listPrepend("xml", listPrepend("xsl", $List$Empty$const));
  } else if (mime_type === "application/xml-dtd") {
    return listPrepend("dtd", $List$Empty$const);
  } else if (mime_type === "application/xop+xml") {
    return listPrepend("xop", $List$Empty$const);
  } else if (mime_type === "application/xproc+xml") {
    return listPrepend("xpl", $List$Empty$const);
  } else if (mime_type === "application/xslt+xml") {
    return listPrepend("xslt", $List$Empty$const);
  } else if (mime_type === "application/xspf+xml") {
    return listPrepend("xspf", $List$Empty$const);
  } else if (mime_type === "application/xv+xml") {
    return listPrepend(
      "mxml",
      listPrepend(
        "xhvml",
        listPrepend("xvml", listPrepend("xvm", $List$Empty$const)),
      ),
    );
  } else if (mime_type === "application/yang") {
    return listPrepend("yang", $List$Empty$const);
  } else if (mime_type === "application/yin+xml") {
    return listPrepend("yin", $List$Empty$const);
  } else if (mime_type === "application/zip") {
    return listPrepend("zip", $List$Empty$const);
  } else if (mime_type === "audio/adpcm") {
    return listPrepend("adp", $List$Empty$const);
  } else if (mime_type === "audio/basic") {
    return listPrepend("au", listPrepend("snd", $List$Empty$const));
  } else if (mime_type === "audio/midi") {
    return listPrepend(
      "mid",
      listPrepend(
        "midi",
        listPrepend("kar", listPrepend("rmi", $List$Empty$const)),
      ),
    );
  } else if (mime_type === "audio/mp4") {
    return listPrepend("m4a", listPrepend("mp4a", $List$Empty$const));
  } else if (mime_type === "audio/mpeg") {
    return listPrepend(
      "mpga",
      listPrepend(
        "mp2",
        listPrepend(
          "mp2a",
          listPrepend(
            "mp3",
            listPrepend("m2a", listPrepend("m3a", $List$Empty$const)),
          ),
        ),
      ),
    );
  } else if (mime_type === "audio/ogg") {
    return listPrepend(
      "oga",
      listPrepend(
        "ogg",
        listPrepend("spx", listPrepend("opus", $List$Empty$const)),
      ),
    );
  } else if (mime_type === "audio/s3m") {
    return listPrepend("s3m", $List$Empty$const);
  } else if (mime_type === "audio/silk") {
    return listPrepend("sil", $List$Empty$const);
  } else if (mime_type === "audio/vnd.dece.audio") {
    return listPrepend("uva", listPrepend("uvva", $List$Empty$const));
  } else if (mime_type === "audio/vnd.digital-winds") {
    return listPrepend("eol", $List$Empty$const);
  } else if (mime_type === "audio/vnd.dra") {
    return listPrepend("dra", $List$Empty$const);
  } else if (mime_type === "audio/vnd.dts") {
    return listPrepend("dts", $List$Empty$const);
  } else if (mime_type === "audio/vnd.dts.hd") {
    return listPrepend("dtshd", $List$Empty$const);
  } else if (mime_type === "audio/vnd.lucent.voice") {
    return listPrepend("lvp", $List$Empty$const);
  } else if (mime_type === "audio/vnd.ms-playready.media.pya") {
    return listPrepend("pya", $List$Empty$const);
  } else if (mime_type === "audio/vnd.nuera.ecelp4800") {
    return listPrepend("ecelp4800", $List$Empty$const);
  } else if (mime_type === "audio/vnd.nuera.ecelp7470") {
    return listPrepend("ecelp7470", $List$Empty$const);
  } else if (mime_type === "audio/vnd.nuera.ecelp9600") {
    return listPrepend("ecelp9600", $List$Empty$const);
  } else if (mime_type === "audio/vnd.rip") {
    return listPrepend("rip", $List$Empty$const);
  } else if (mime_type === "audio/webm") {
    return listPrepend("weba", $List$Empty$const);
  } else if (mime_type === "audio/x-aac") {
    return listPrepend("aac", $List$Empty$const);
  } else if (mime_type === "audio/x-aiff") {
    return listPrepend(
      "aif",
      listPrepend("aiff", listPrepend("aifc", $List$Empty$const)),
    );
  } else if (mime_type === "audio/x-caf") {
    return listPrepend("caf", $List$Empty$const);
  } else if (mime_type === "audio/x-flac") {
    return listPrepend("flac", $List$Empty$const);
  } else if (mime_type === "audio/x-matroska") {
    return listPrepend("mka", $List$Empty$const);
  } else if (mime_type === "audio/x-mpegurl") {
    return listPrepend("m3u", $List$Empty$const);
  } else if (mime_type === "audio/x-ms-wax") {
    return listPrepend("wax", $List$Empty$const);
  } else if (mime_type === "audio/x-ms-wma") {
    return listPrepend("wma", $List$Empty$const);
  } else if (mime_type === "audio/x-pn-realaudio") {
    return listPrepend("ram", listPrepend("ra", $List$Empty$const));
  } else if (mime_type === "audio/x-pn-realaudio-plugin") {
    return listPrepend("rmp", $List$Empty$const);
  } else if (mime_type === "audio/x-wav") {
    return listPrepend("wav", $List$Empty$const);
  } else if (mime_type === "audio/xm") {
    return listPrepend("xm", $List$Empty$const);
  } else if (mime_type === "chemical/x-cdx") {
    return listPrepend("cdx", $List$Empty$const);
  } else if (mime_type === "chemical/x-cif") {
    return listPrepend("cif", $List$Empty$const);
  } else if (mime_type === "chemical/x-cmdf") {
    return listPrepend("cmdf", $List$Empty$const);
  } else if (mime_type === "chemical/x-cml") {
    return listPrepend("cml", $List$Empty$const);
  } else if (mime_type === "chemical/x-csml") {
    return listPrepend("csml", $List$Empty$const);
  } else if (mime_type === "chemical/x-xyz") {
    return listPrepend("xyz", $List$Empty$const);
  } else if (mime_type === "font/collection") {
    return listPrepend("ttc", $List$Empty$const);
  } else if (mime_type === "font/otf") {
    return listPrepend("otf", $List$Empty$const);
  } else if (mime_type === "font/ttf") {
    return listPrepend("ttf", $List$Empty$const);
  } else if (mime_type === "font/woff") {
    return listPrepend("woff", $List$Empty$const);
  } else if (mime_type === "font/woff2") {
    return listPrepend("woff2", $List$Empty$const);
  } else if (mime_type === "image/avif") {
    return listPrepend("avif", $List$Empty$const);
  } else if (mime_type === "image/bmp") {
    return listPrepend("bmp", $List$Empty$const);
  } else if (mime_type === "image/cgm") {
    return listPrepend("cgm", $List$Empty$const);
  } else if (mime_type === "image/g3fax") {
    return listPrepend("g3", $List$Empty$const);
  } else if (mime_type === "image/gif") {
    return listPrepend("gif", $List$Empty$const);
  } else if (mime_type === "image/ief") {
    return listPrepend("ief", $List$Empty$const);
  } else if (mime_type === "image/jpeg") {
    return listPrepend(
      "jpeg",
      listPrepend("jpg", listPrepend("jpe", $List$Empty$const)),
    );
  } else if (mime_type === "image/jxl") {
    return listPrepend("jxl", $List$Empty$const);
  } else if (mime_type === "image/ktx") {
    return listPrepend("ktx", $List$Empty$const);
  } else if (mime_type === "image/png") {
    return listPrepend("png", $List$Empty$const);
  } else if (mime_type === "image/prs.btif") {
    return listPrepend("btif", $List$Empty$const);
  } else if (mime_type === "image/sgi") {
    return listPrepend("sgi", $List$Empty$const);
  } else if (mime_type === "image/svg+xml") {
    return listPrepend("svg", listPrepend("svgz", $List$Empty$const));
  } else if (mime_type === "image/tiff") {
    return listPrepend("tiff", listPrepend("tif", $List$Empty$const));
  } else if (mime_type === "image/vnd.adobe.photoshop") {
    return listPrepend("psd", $List$Empty$const);
  } else if (mime_type === "image/vnd.dece.graphic") {
    return listPrepend(
      "uvi",
      listPrepend(
        "uvvi",
        listPrepend("uvg", listPrepend("uvvg", $List$Empty$const)),
      ),
    );
  } else if (mime_type === "image/vnd.djvu") {
    return listPrepend("djvu", listPrepend("djv", $List$Empty$const));
  } else if (mime_type === "image/vnd.dvb.subtitle") {
    return listPrepend("sub", $List$Empty$const);
  } else if (mime_type === "image/vnd.dwg") {
    return listPrepend("dwg", $List$Empty$const);
  } else if (mime_type === "image/vnd.dxf") {
    return listPrepend("dxf", $List$Empty$const);
  } else if (mime_type === "image/vnd.fastbidsheet") {
    return listPrepend("fbs", $List$Empty$const);
  } else if (mime_type === "image/vnd.fpx") {
    return listPrepend("fpx", $List$Empty$const);
  } else if (mime_type === "image/vnd.fst") {
    return listPrepend("fst", $List$Empty$const);
  } else if (mime_type === "image/vnd.fujixerox.edmics-mmr") {
    return listPrepend("mmr", $List$Empty$const);
  } else if (mime_type === "image/vnd.fujixerox.edmics-rlc") {
    return listPrepend("rlc", $List$Empty$const);
  } else if (mime_type === "image/vnd.ms-modi") {
    return listPrepend("mdi", $List$Empty$const);
  } else if (mime_type === "image/vnd.ms-photo") {
    return listPrepend("wdp", $List$Empty$const);
  } else if (mime_type === "image/vnd.net-fpx") {
    return listPrepend("npx", $List$Empty$const);
  } else if (mime_type === "image/vnd.wap.wbmp") {
    return listPrepend("wbmp", $List$Empty$const);
  } else if (mime_type === "image/vnd.xiff") {
    return listPrepend("xif", $List$Empty$const);
  } else if (mime_type === "image/webp") {
    return listPrepend("webp", $List$Empty$const);
  } else if (mime_type === "image/x-3ds") {
    return listPrepend("3ds", $List$Empty$const);
  } else if (mime_type === "image/x-cmu-raster") {
    return listPrepend("ras", $List$Empty$const);
  } else if (mime_type === "image/x-cmx") {
    return listPrepend("cmx", $List$Empty$const);
  } else if (mime_type === "image/x-freehand") {
    return listPrepend(
      "fh",
      listPrepend(
        "fhc",
        listPrepend(
          "fh4",
          listPrepend("fh5", listPrepend("fh7", $List$Empty$const)),
        ),
      ),
    );
  } else if (mime_type === "image/x-icon") {
    return listPrepend("ico", $List$Empty$const);
  } else if (mime_type === "image/x-mrsid-image") {
    return listPrepend("sid", $List$Empty$const);
  } else if (mime_type === "image/x-pcx") {
    return listPrepend("pcx", $List$Empty$const);
  } else if (mime_type === "image/x-pict") {
    return listPrepend("pic", listPrepend("pct", $List$Empty$const));
  } else if (mime_type === "image/x-portable-anymap") {
    return listPrepend("pnm", $List$Empty$const);
  } else if (mime_type === "image/x-portable-bitmap") {
    return listPrepend("pbm", $List$Empty$const);
  } else if (mime_type === "image/x-portable-graymap") {
    return listPrepend("pgm", $List$Empty$const);
  } else if (mime_type === "image/x-portable-pixmap") {
    return listPrepend("ppm", $List$Empty$const);
  } else if (mime_type === "image/x-rgb") {
    return listPrepend("rgb", $List$Empty$const);
  } else if (mime_type === "image/x-tga") {
    return listPrepend("tga", $List$Empty$const);
  } else if (mime_type === "image/x-xbitmap") {
    return listPrepend("xbm", $List$Empty$const);
  } else if (mime_type === "image/x-xpixmap") {
    return listPrepend("xpm", $List$Empty$const);
  } else if (mime_type === "image/x-xwindowdump") {
    return listPrepend("xwd", $List$Empty$const);
  } else if (mime_type === "message/rfc822") {
    return listPrepend("eml", listPrepend("mime", $List$Empty$const));
  } else if (mime_type === "model/iges") {
    return listPrepend("igs", listPrepend("iges", $List$Empty$const));
  } else if (mime_type === "model/mesh") {
    return listPrepend(
      "msh",
      listPrepend("mesh", listPrepend("silo", $List$Empty$const)),
    );
  } else if (mime_type === "model/vnd.collada+xml") {
    return listPrepend("dae", $List$Empty$const);
  } else if (mime_type === "model/vnd.dwf") {
    return listPrepend("dwf", $List$Empty$const);
  } else if (mime_type === "model/vnd.gdl") {
    return listPrepend("gdl", $List$Empty$const);
  } else if (mime_type === "model/vnd.gtw") {
    return listPrepend("gtw", $List$Empty$const);
  } else if (mime_type === "model/vnd.vtu") {
    return listPrepend("vtu", $List$Empty$const);
  } else if (mime_type === "model/vrml") {
    return listPrepend("wrl", listPrepend("vrml", $List$Empty$const));
  } else if (mime_type === "model/x3d+binary") {
    return listPrepend("x3db", listPrepend("x3dbz", $List$Empty$const));
  } else if (mime_type === "model/x3d+vrml") {
    return listPrepend("x3dv", listPrepend("x3dvz", $List$Empty$const));
  } else if (mime_type === "model/x3d+xml") {
    return listPrepend("x3d", listPrepend("x3dz", $List$Empty$const));
  } else if (mime_type === "text/cache-manifest") {
    return listPrepend("appcache", $List$Empty$const);
  } else if (mime_type === "text/calendar") {
    return listPrepend("ics", listPrepend("ifb", $List$Empty$const));
  } else if (mime_type === "text/css") {
    return listPrepend("css", $List$Empty$const);
  } else if (mime_type === "text/csv") {
    return listPrepend("csv", $List$Empty$const);
  } else if (mime_type === "text/html") {
    return listPrepend("html", listPrepend("htm", $List$Empty$const));
  } else if (mime_type === "text/javascript") {
    return listPrepend("js", listPrepend("mjs", $List$Empty$const));
  } else if (mime_type === "text/n3") {
    return listPrepend("n3", $List$Empty$const);
  } else if (mime_type === "text/plain") {
    return listPrepend(
      "txt",
      listPrepend(
        "text",
        listPrepend(
          "conf",
          listPrepend(
            "def",
            listPrepend(
              "list",
              listPrepend("log", listPrepend("in", $List$Empty$const)),
            ),
          ),
        ),
      ),
    );
  } else if (mime_type === "text/prs.lines.tag") {
    return listPrepend("dsc", $List$Empty$const);
  } else if (mime_type === "text/richtext") {
    return listPrepend("rtx", $List$Empty$const);
  } else if (mime_type === "text/sgml") {
    return listPrepend("sgml", listPrepend("sgm", $List$Empty$const));
  } else if (mime_type === "text/tab-separated-values") {
    return listPrepend("tsv", $List$Empty$const);
  } else if (mime_type === "text/troff") {
    return listPrepend(
      "t",
      listPrepend(
        "tr",
        listPrepend(
          "roff",
          listPrepend(
            "man",
            listPrepend("me", listPrepend("ms", $List$Empty$const)),
          ),
        ),
      ),
    );
  } else if (mime_type === "text/turtle") {
    return listPrepend("ttl", $List$Empty$const);
  } else if (mime_type === "text/uri-list") {
    return listPrepend(
      "uri",
      listPrepend("uris", listPrepend("urls", $List$Empty$const)),
    );
  } else if (mime_type === "text/vcard") {
    return listPrepend("vcard", $List$Empty$const);
  } else if (mime_type === "text/vnd.curl") {
    return listPrepend("curl", $List$Empty$const);
  } else if (mime_type === "text/vnd.curl.dcurl") {
    return listPrepend("dcurl", $List$Empty$const);
  } else if (mime_type === "text/vnd.curl.mcurl") {
    return listPrepend("mcurl", $List$Empty$const);
  } else if (mime_type === "text/vnd.curl.scurl") {
    return listPrepend("scurl", $List$Empty$const);
  } else if (mime_type === "text/vnd.dvb.subtitle") {
    return listPrepend("sub", $List$Empty$const);
  } else if (mime_type === "text/vnd.fly") {
    return listPrepend("fly", $List$Empty$const);
  } else if (mime_type === "text/vnd.fmi.flexstor") {
    return listPrepend("flx", $List$Empty$const);
  } else if (mime_type === "text/vnd.graphviz") {
    return listPrepend("gv", $List$Empty$const);
  } else if (mime_type === "text/vnd.in3d.3dml") {
    return listPrepend("3dml", $List$Empty$const);
  } else if (mime_type === "text/vnd.in3d.spot") {
    return listPrepend("spot", $List$Empty$const);
  } else if (mime_type === "text/vnd.sun.j2me.app-descriptor") {
    return listPrepend("jad", $List$Empty$const);
  } else if (mime_type === "text/vnd.wap.wml") {
    return listPrepend("wml", $List$Empty$const);
  } else if (mime_type === "text/vnd.wap.wmlscript") {
    return listPrepend("wmls", $List$Empty$const);
  } else if (mime_type === "text/x-asm") {
    return listPrepend("s", listPrepend("asm", $List$Empty$const));
  } else if (mime_type === "text/x-c") {
    return listPrepend(
      "c",
      listPrepend(
        "cc",
        listPrepend(
          "cxx",
          listPrepend(
            "cpp",
            listPrepend(
              "h",
              listPrepend("hh", listPrepend("dic", $List$Empty$const)),
            ),
          ),
        ),
      ),
    );
  } else if (mime_type === "text/x-fortran") {
    return listPrepend(
      "f",
      listPrepend(
        "for",
        listPrepend("f77", listPrepend("f90", $List$Empty$const)),
      ),
    );
  } else if (mime_type === "text/x-java-source") {
    return listPrepend("java", $List$Empty$const);
  } else if (mime_type === "text/x-nfo") {
    return listPrepend("nfo", $List$Empty$const);
  } else if (mime_type === "text/x-opml") {
    return listPrepend("opml", $List$Empty$const);
  } else if (mime_type === "text/x-pascal") {
    return listPrepend("p", listPrepend("pas", $List$Empty$const));
  } else if (mime_type === "text/x-setext") {
    return listPrepend("etx", $List$Empty$const);
  } else if (mime_type === "text/x-sfv") {
    return listPrepend("sfv", $List$Empty$const);
  } else if (mime_type === "text/x-uuencode") {
    return listPrepend("uu", $List$Empty$const);
  } else if (mime_type === "text/x-vcalendar") {
    return listPrepend("vcs", $List$Empty$const);
  } else if (mime_type === "text/x-vcard") {
    return listPrepend("vcf", $List$Empty$const);
  } else if (mime_type === "video/3gpp") {
    return listPrepend("3gp", $List$Empty$const);
  } else if (mime_type === "video/3gpp2") {
    return listPrepend("3g2", $List$Empty$const);
  } else if (mime_type === "video/h261") {
    return listPrepend("h261", $List$Empty$const);
  } else if (mime_type === "video/h263") {
    return listPrepend("h263", $List$Empty$const);
  } else if (mime_type === "video/h264") {
    return listPrepend("h264", $List$Empty$const);
  } else if (mime_type === "video/jpeg") {
    return listPrepend("jpgv", $List$Empty$const);
  } else if (mime_type === "video/jpm") {
    return listPrepend("jpm", listPrepend("jpgm", $List$Empty$const));
  } else if (mime_type === "video/mj2") {
    return listPrepend("mj2", listPrepend("mjp2", $List$Empty$const));
  } else if (mime_type === "video/mp2t") {
    return listPrepend(
      "ts",
      listPrepend(
        "m2t",
        listPrepend("m2ts", listPrepend("mts", $List$Empty$const)),
      ),
    );
  } else if (mime_type === "video/mp4") {
    return listPrepend(
      "mp4",
      listPrepend("mp4v", listPrepend("mpg4", $List$Empty$const)),
    );
  } else if (mime_type === "video/mpeg") {
    return listPrepend(
      "mpeg",
      listPrepend(
        "mpg",
        listPrepend(
          "mpe",
          listPrepend("m1v", listPrepend("m2v", $List$Empty$const)),
        ),
      ),
    );
  } else if (mime_type === "video/ogg") {
    return listPrepend("ogv", $List$Empty$const);
  } else if (mime_type === "video/quicktime") {
    return listPrepend("qt", listPrepend("mov", $List$Empty$const));
  } else if (mime_type === "video/vnd.dece.hd") {
    return listPrepend("uvh", listPrepend("uvvh", $List$Empty$const));
  } else if (mime_type === "video/vnd.dece.mobile") {
    return listPrepend("uvm", listPrepend("uvvm", $List$Empty$const));
  } else if (mime_type === "video/vnd.dece.pd") {
    return listPrepend("uvp", listPrepend("uvvp", $List$Empty$const));
  } else if (mime_type === "video/vnd.dece.sd") {
    return listPrepend("uvs", listPrepend("uvvs", $List$Empty$const));
  } else if (mime_type === "video/vnd.dece.video") {
    return listPrepend("uvv", listPrepend("uvvv", $List$Empty$const));
  } else if (mime_type === "video/vnd.dvb.file") {
    return listPrepend("dvb", $List$Empty$const);
  } else if (mime_type === "video/vnd.fvt") {
    return listPrepend("fvt", $List$Empty$const);
  } else if (mime_type === "video/vnd.mpegurl") {
    return listPrepend("mxu", listPrepend("m4u", $List$Empty$const));
  } else if (mime_type === "video/vnd.ms-playready.media.pyv") {
    return listPrepend("pyv", $List$Empty$const);
  } else if (mime_type === "video/vnd.uvvu.mp4") {
    return listPrepend("uvu", listPrepend("uvvu", $List$Empty$const));
  } else if (mime_type === "video/vnd.vivo") {
    return listPrepend("viv", $List$Empty$const);
  } else if (mime_type === "video/webm") {
    return listPrepend("webm", $List$Empty$const);
  } else if (mime_type === "video/x-f4v") {
    return listPrepend("f4v", $List$Empty$const);
  } else if (mime_type === "video/x-fli") {
    return listPrepend("fli", $List$Empty$const);
  } else if (mime_type === "video/x-flv") {
    return listPrepend("flv", $List$Empty$const);
  } else if (mime_type === "video/x-m4v") {
    return listPrepend("m4v", $List$Empty$const);
  } else if (mime_type === "video/x-matroska") {
    return listPrepend(
      "mkv",
      listPrepend("mk3d", listPrepend("mks", $List$Empty$const)),
    );
  } else if (mime_type === "video/x-mng") {
    return listPrepend("mng", $List$Empty$const);
  } else if (mime_type === "video/x-ms-asf") {
    return listPrepend("asf", listPrepend("asx", $List$Empty$const));
  } else if (mime_type === "video/x-ms-vob") {
    return listPrepend("vob", $List$Empty$const);
  } else if (mime_type === "video/x-ms-wm") {
    return listPrepend("wm", $List$Empty$const);
  } else if (mime_type === "video/x-ms-wmv") {
    return listPrepend("wmv", $List$Empty$const);
  } else if (mime_type === "video/x-ms-wmx") {
    return listPrepend("wmx", $List$Empty$const);
  } else if (mime_type === "video/x-ms-wvx") {
    return listPrepend("wvx", $List$Empty$const);
  } else if (mime_type === "video/x-msvideo") {
    return listPrepend("avi", $List$Empty$const);
  } else if (mime_type === "video/x-sgi-movie") {
    return listPrepend("movie", $List$Empty$const);
  } else if (mime_type === "video/x-smv") {
    return listPrepend("smv", $List$Empty$const);
  } else if (mime_type === "x-conference/x-cooltalk") {
    return listPrepend("ice", $List$Empty$const);
  } else {
    return $List$Empty$const;
  }
}
