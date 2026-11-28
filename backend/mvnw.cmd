@REM Maven Wrapper Script
@echo off
set "MAVEN_CMD=C:\Users\VAMSI\.m2\wrapper\dists\apache-maven-3.10.2\029671b4cede4cdd1ecdf50317a87c5a891b68e78ab1d012b4086b815835387d\bin\mvn.cmd"
if exist "%MAVEN_CMD%" (
    "%MAVEN_CMD%" %*
) else (
    echo Maven executable not found!
    exit /b 1
)
