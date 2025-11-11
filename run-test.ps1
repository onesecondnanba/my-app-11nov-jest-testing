# Run the Jest tests
$testOutput = & npm test -- --testNamePattern="UserProfileForm" --no-coverage --forceExit 2>&1
Write-Output $testOutput
